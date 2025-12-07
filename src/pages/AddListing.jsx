// src/pages/AddListing.jsx
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

// ⚠ IMPORTANT : remplace par TES variables d'environnement
const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function AddListing() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [city, setCity] = useState("");
    const [category, setCategory] = useState("");
    const [phone, setPhone] = useState("");
    const [file, setFile] = useState(null);

    async function handleCreate(e) {
        e.preventDefault();

        // 🔐 Récupérer l’utilisateur connecté
        const { data: userData } = await supabase.auth.getUser();
        if (!userData?.user?.id) {
            alert("Vous devez être connecté !");
            return;
        }

        const form = new FormData();
        form.append("title", title);
        form.append("description", description);
        form.append("price", price);
        form.append("city", city);
        form.append("category", category);
        form.append("phone", phone);
        if (file) form.append("file", file);

        // URL de ton edge function
        const functionUrl = "https://kzmubseuaonwvrnlhzng.functions.supabase.co/create_listing";

        const res = await fetch(functionUrl, {
            method: "POST",
            body: form,
            headers: {
                // 🔥 INDISPENSABLE : envoyer l’ID utilisateur
                "x-user-id": userData.user.id
            }
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data?.error || "Erreur lors de la création");
        } else {
            alert("Annonce publiée !");
            window.location.href = "/annonces";
        }
    }

    return (
        <div className="card">
            <h2>Publier une annonce</h2>
            <form onSubmit={handleCreate}>
                <input placeholder="Titre" onChange={e => setTitle(e.target.value)} required />
                <textarea placeholder="Description" onChange={e => setDescription(e.target.value)} required />
                <input placeholder="Prix" type="number" onChange={e => setPrice(e.target.value)} />
                <input placeholder="Ville" onChange={e => setCity(e.target.value)} />
                <input placeholder="Catégorie" onChange={e => setCategory(e.target.value)} />
                <input placeholder="Numéro WhatsApp" onChange={e => setPhone(e.target.value)} />
                <input type="file" onChange={e => setFile(e.target.files[0])} />
                <button type="submit">Publier</button>
            </form>
        </div>
    );
}
