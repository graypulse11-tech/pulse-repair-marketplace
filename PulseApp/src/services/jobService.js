// jobService.js — Supabase-backed jobs/requests/quotes
import { supabase } from '../config/supabase';

// ---- Customer: post a problem ----
export const postProblem = async (problem) => {
  const { data, error } = await supabase.from('requests').insert({
    customer_id: problem.customerId,
    title: problem.title,
    description: problem.description,
    category: problem.category,
    urgency: problem.urgency,
    budget: problem.budget ? Number(problem.budget) : null,
    image_url: problem.imageUrl || null,
    status: 'open',
  }).select().single();
  if (error) throw error;
  return data;
};

// ---- Customer: fetch my requests ----
export const getMyRequests = (userId, onUpdate) => {
  const fetch = async () => {
    const { data } = await supabase
      .from('requests')
      .select('*')
      .eq('customer_id', userId)
      .order('created_at', { ascending: false });
    onUpdate(data || []);
  };
  fetch();
  const channel = supabase
    .channel('requests-' + userId)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'requests', filter: `customer_id=eq.${userId}` }, fetch)
    .subscribe();
  return () => supabase.removeChannel(channel);
};

// ---- Technician: fetch open jobs nearby ----
export const getOpenJobs = (onUpdate) => {
  const fetch = async () => {
    const { data } = await supabase
      .from('requests')
      .select('*')
      .eq('status', 'open')
      .order('created_at', { ascending: false });
    onUpdate(data || []);
  };
  fetch();
  const channel = supabase
    .channel('open-jobs')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'requests' }, fetch)
    .subscribe();
  return () => supabase.removeChannel(channel);
};

// ---- Technician: my jobs (quotes I sent) ----
export const getMyJobs = (techId, onUpdate) => {
  const fetch = async () => {
    const { data } = await supabase
      .from('quotes')
      .select('*, requests(*)')
      .eq('tech_id', techId)
      .order('created_at', { ascending: false });
    onUpdate(data || []);
  };
  fetch();
  const channel = supabase
    .channel('my-jobs-' + techId)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'quotes', filter: `tech_id=eq.${techId}` }, fetch)
    .subscribe();
  return () => supabase.removeChannel(channel);
};

// ---- Technician: quote on a job ----
export const submitQuote = async (jobId, quote) => {
  const { data, error } = await supabase.from('quotes').insert({
    request_id: jobId,
    tech_id: quote.techId,
    amount: Number(quote.amount),
    message: quote.message || null,
    status: 'pending',
  }).select().single();
  if (error) throw error;
  // mark request as quoted
  await supabase.from('requests').update({ status: 'quoted' }).eq('id', jobId);
  return data;
};

// ---- Technician: accept a job (assign tech) ----
export const acceptJob = async (jobId, techId) => {
  const { error } = await supabase
    .from('requests')
    .update({ status: 'accepted', assigned_tech_id: techId })
    .eq('id', jobId);
  if (error) throw error;
};

// ---- Mark job complete ----
export const completeJob = async (jobId) => {
  const { error } = await supabase
    .from('requests')
    .update({ status: 'completed' })
    .eq('id', jobId);
  if (error) throw error;
};

// ---- Earnings summary (technician) ----
export const getEarnings = (techId, onUpdate) => {
  const fetch = async () => {
    const { data } = await supabase
      .from('quotes')
      .select('*')
      .eq('tech_id', techId)
      .eq('status', 'paid')
      .order('created_at', { ascending: false });
    const total = (data || []).reduce((sum, q) => sum + (Number(q.amount) || 0), 0);
    onUpdate({ jobs: data || [], total });
  };
  fetch();
  const channel = supabase
    .channel('earnings-' + techId)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'quotes', filter: `tech_id=eq.${techId}` }, fetch)
    .subscribe();
  return () => supabase.removeChannel(channel);
};
