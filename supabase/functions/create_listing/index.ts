// supabase-functions/create_listing/index.ts
import { serve } from "std/server";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const supa = createClient(SUPABASE_URL, SERVICE_ROLE);

serve(async (req) => {
    try {
        const form = await req.formData();

        const title = form.get("title")?.toString() ?? "";
        const description = form.get("description")?.toString() ?? "";
        const price = form.get("price")?.toString() ?? null;
        const city = form.get("city")?.toString() ?? "";
        const category = form.get("category")?.toString() ?? "";
        const phone = form.get("phone")?.toString() ?? "";
        const file = form.get("file") as File | null;

        // 🔒 Récupérer l'ID utilisateur
        const userId = req.headers.get("x-user-id");
        if (!userId) {
            return new Response(
                JSON.stringify({ error: "Missing user id (x-user-id header)" }),
                { status: 400 }
            );
        }

        // 🔍 Vérifier combien d’annonces il a publiées ces 7 derniers jours
        const { data: countData, error: countErr } = await supa.rpc(
            "count_user_listings_last_7_days",
            { uid: userId }
        );
        if (countErr) throw countErr;

        const count =
            (Array.isArray(countData) ? countData[0]?.count : countData?.count) ?? 0;

        // 🔍 Vérifier abonnement (table vendors)
        const { data: vendor, error: vendorErr } = await supa
            .from("vendors")
            .select("subscription_active, subscription_expires_at")
            .eq("id", userId)
            .single();

        if (vendorErr) throw vendorErr;

        const active = vendor?.subscription_active;
        const expiresAt = vendor?.subscription_expires_at
            ? new Date(vendor.subscription_expires_at)
            : null;

        const isPremium = active && (!expiresAt || expiresAt > new Date());

        // 🔐 Si gratuit → maximum 2 annonces / 7 jours
        if (!isPremium && count >= 2) {
            return new Response(
                JSON.stringify({
                    error: "Limite gratuite atteinte. Passez à Premium."
                }),
                { status: 403 }
            );
        }

        // 📤 Upload image (si fournie)
        let image_url: string | null = null;

        if (file && file.size > 0) {
            const fileName = ${ Date.now()
        }_${ file.name };
        const arrayBuffer = await file.arrayBuffer();
        const uint8 = new Uint8Array(arrayBuffer);

        const upload = await supa.storage
            .from("images")
            .upload(fileName, uint8, {
                contentType: file.type
            });

        if (upload.error) throw upload.error;

        const { data: publicUrlData } = supa.storage
            .from("images")
            .getPublicUrl(fileName);

        image_url = publicUrlData.publicUrl;
    }

        // 📝 Insérer l'annonce en DB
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
        { status: 200 }
    );
} catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
        status: 500
    });
}
});
