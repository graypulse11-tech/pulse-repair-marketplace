from supabase import create_client, Client

from config import settings

# Service-role client. Use only on the server. Never ship this key to the app.
supabase: Client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
