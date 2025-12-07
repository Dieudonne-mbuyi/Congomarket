// src/pages/Listings.jsx
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import AdCard from "../components/AdCard";

export default function Listings() {
    const [items, setItems] = useState([]);

    useEffect(() => { load() }, []);

    async function load() {
        const { data, error } = await supabase.from("listings").select("*").order("created_at", { ascending: false });
        if (error) { console.error(error); return }
        setItems(data || []);
    }

    return (
        <div>
            <h2>Dernières annonces</h2>
            <div>
                {items.length === 0 && <p>Aucune annonce pour l'instant.</p>}
                {items.map(item => <AdCard key={item.id} item={item} />)}
            </div>
        </div>
    );
}
