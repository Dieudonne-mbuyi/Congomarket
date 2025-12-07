// supabase-functions/stripe_webhook/index.ts
// Exemple simple: recevoir events Stripe et mettre à jour vendors.subscription_active
import { serve } from "std/server";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const supa = createClient(SUPABASE_URL!, SERVICE_ROLE!);

serve(async (req) => {
    try {
        const event = await req.json();
        // Exemple : si event.type === 'checkout.session.completed', récupérer client_reference_id = vendor id
        if (event.type === "checkout.session.completed") {
            const session = event.data.object;
            const vendorId = session.client_reference_id; // si vous l'avez mis
            // marquer l'abonnement actif et fixer une date d'expiration selon le plan
            await supa.from("vendors").update({ subscription_active: true, subscription_expires_at: new Date(new Date().setMonth(new Date().getMonth() + 1)) }).eq("id", vendorId);
        }
        return new Response(JSON.stringify({ received: true }), { status: 200 });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }
});
