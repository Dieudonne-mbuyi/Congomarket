// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [ads, setAds] = useState([]);

    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => {
            if (!data.user) { window.location.href = "/login"; return }
            setUser(data.user);
            fetchAds(data.user.id);
        });
    }, []);

    async function fetchAds(userId) {
        const { data } = await supabase.from("listings").select("*").eq("owner_id", userId).order("created_at", { ascending: false });
        setAds(data || []);
    }

    async function deleteAd(id) {
        if (!confirm("Supprimer cette annonce ?")) return;
        await supabase.from("listings").delete().eq("id", id);
        setAds(ads.filter(a => a.id !== id));
    }

    return (
        <div>
            <h2>Mon tableau de bord</h2>
            <a href="/add-listing"><button>Nouvelle annonce</button></a>
            <div style={{ marginTop: 12 }}>
                {ads.map(a => (
                    <div key={a.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div><b>{a.title}</b><div style={{ color: "#64748b" }}>{a.price} FC • {a.city}</div></div>
                        <div>
                            <a href={`/annonce/${a.id}`}><button>Voir</button></a>
                            <button style={{ marginLeft: 8 }} onClick={() => deleteAd(a.id)}>Supprimer</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
