import { serve } from "std/server";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const supa = createClient(SUPABASE_URL, SERVICE_ROLE);

// Headers CORS
const corsHeaders = {
    "Access-Control-Allow-Origin": "http://localhost:5173", // mets ton domaine ici
    "Access-Control-Allow-Headers": "authorization, x-user-id, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Credentials": "true"
};

serve(async (req) => {
    // ⭐ Répondre immédiatement au préflight OPTIONS
    if (req.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders });
    }

    try {
        const form = await req.formData();
        const title = form.get("title")?.toString() ?? "";
        const description = form.get("description")?.toString() ?? "";
        const price = form.get("price")?.toString() ?? null;
        const city = form.get("city")?.toString() ?? "";
        const category = form.get("category")?.toString() ?? "";
        const phone = form.get("phone")?.toString() ?? "";
        const file = form.get("file") as File | null;

        // ID user
        const userId = req.headers.get("x-user-id");
        if (!userId) {
            return new Response(
                JSON.stringify({ error: "Missing user id" }),
                { status: 400, headers: corsHeaders }
            );
        }

        // Count listing last 7 days
        const { data: countData } = await supa.rpc(
            "count_user_listings_last_7_days",
            { uid: userId }
        );
        const count = (Array.isArray(countData) ? countData[0]?.count : countData?.count) ?? 0;

        // Vendor subscription check
        const { data: vendor } = await supa
            .from("vendors")
            .select("subscription_active, subscription_expires_at")
            .eq("id", userId)
            .single();

        const isPremium =
            vendor?.subscription_active &&
            (!vendor.subscription_expires_at ||
                new Date(vendor.subscription_expires_at) > new Date());

        if (!isPremium && count >= 2) {
            return new Response(
                JSON.stringify({
                    error: "Limite gratuite atteinte. Passez à Premium."
                }),
                { status: 403, headers: corsHeaders }
            );
        }

        // Upload file
        let image_url = null;
        if (file && file.size > 0) {
            const fileName = `${Date.now()
                }_${file.name} `;
            const uint8 = new Uint8Array(await file.arrayBuffer());

            const upload = await supa.storage
                .from("images")
                .upload(fileName, uint8, { contentType: file.type });

            if (upload.error) throw upload.error;

            const publicUrl = supa.storage
                .from("images")
                .getPublicUrl(fileName).data.publicUrl;

            image_url = publicUrl;
        }

        // Insert listing
        const { data: inserted, error: insertErr } = await supa
            .from("listings")
            .insert([
                {
                    title,
                    description,
                    price: price ? parseInt(price) : null,
                    city,
                    category,
                    phone,
                    image_url,
                    owner_id: userId
                }
            ])
            .select()
            .single();

        if (insertErr) throw insertErr;

        return new Response(
            JSON.stringify({ ok: true, listing: inserted }),
            { status: 200, headers: corsHeaders }
        );
    } catch (err) {
        return new Response(
            JSON.stringify({ error: err.message }),
            { status: 500, headers: corsHeaders }
        );
    }
});
