// supabase-functions/check_free_limit/index.ts
// Cette function vérifie si l'utilisateur peut encore poster gratuitement (<=2 annonces / 7 jours)
import { serve } from "std/server";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const supa = createClient(SUPABASE_URL!, SERVICE_ROLE!);

serve(async (req) => {
    try {
        const { userId } = await req.json();
        if (!userId) return new Response(JSON.stringify({ error: "userId manquant" }), { status: 400 });

        const { data, error } = await supa.rpc('count_user_listings_last_7_days', { uid: userId });
        if (error) throw error;
        const count = Array.isArray(data) ? data[0]?.count ?? 0 : data?.count ?? 0;
        return new Response(JSON.stringify({ allowed: count < 2, count }), { status: 200 });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }
});
