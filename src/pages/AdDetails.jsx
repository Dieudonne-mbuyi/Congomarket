// src/pages/AdDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function AdDetails() {
    const { id } = useParams();
    const [ad, setAd] = useState(null);

    useEffect(() => { if (id) fetchAd() }, [id]);

    async function fetchAd() {
        const { data, error } = await supabase.from("listings").select("*").eq("id", id).single();
        if (error) { console.error(error); return }
        setAd(data);
    }

    if (!ad) return <div>Chargement...</div>;
    return (
        <div className="card">
            <img src={ad.image_url || "/placeholder.png"} alt="" style={{ width: "100%", height: 360, objectFit: "cover", borderRadius: 8 }} />
            <h1>{ad.title}</h1>
            <div style={{ color: "#065f46", fontWeight: 700 }}>{ad.price} FC</div>
            <p>{ad.description}</p>
            <div>Ville: {ad.city} • Catégorie: {ad.category}</div>
            <a href={`https://wa.me/243${ad.phone}`} target="_blank" rel="noreferrer"><button>Contacter le vendeur</button></a>
        </div >
    );
}
