// chatService.js — Supabase-backed chat
import { supabase } from '../config/supabase';

// Send a message
export const sendMessage = async ({ chatId, senderId, senderRole, text }) => {
  const { data, error } = await supabase.from('messages').insert({
    request_id: chatId,
    sender_id: senderId,
    sender_role: senderRole,
    text,
    read: false,
  }).select().single();
  if (error) throw error;
  return data;
};

// Subscribe to messages for a chat (request)
export const subscribeToMessages = (chatId, onUpdate) => {
  const fetch = async () => {
    const { data } = await supabase
      .from('messages')
      .select('*')
      .eq('request_id', chatId)
      .order('created_at', { ascending: true });
    onUpdate(data || []);
  };
  fetch();
  const channel = supabase
    .channel('messages-' + chatId)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'messages', filter: `request_id=eq.${chatId}` }, fetch)
    .subscribe();
  return () => supabase.removeChannel(channel);
};

// Mark messages as read
export const markMessagesRead = async (chatId, currentUserId) => {
  const { error } = await supabase
    .from('messages')
    .update({ read: true })
    .eq('request_id', chatId)
    .eq('read', false)
    .neq('sender_id', currentUserId);
  if (error) throw error;
};
