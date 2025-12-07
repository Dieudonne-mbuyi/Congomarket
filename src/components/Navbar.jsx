// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => setUser(data.user || null));
        const sub = supabase.auth.onAuthStateChange((_e, session) => {
            setUser(session?.user ?? null);
        });
        return () => sub.data?.subscription?.unsubscribe?.();
    }, []);

    async function logout() {
        await supabase.auth.signOut();
        window.location.href = "/";
    }

    return (
        <nav style={{ background: "#0f172a", color: "white", padding: 12 }}>
            <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
                <Link to="/" style={{ color: "white", fontWeight: 700 }}>Congomarket</Link>
                <Link to="/annonces" style={{ color: "white" }}>Annonces</Link>
                <div style={{ marginLeft: "auto" }}>
                    {user ? (
                        <>
                            <Link to="/dashboard" style={{ color: "white", marginRight: 12 }}>Dashboard</Link>
                            <button onClick={logout}>Déconnexion</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" style={{ color: "white", marginRight: 12 }}>Connexion</Link>
                            <Link to="/register" style={{ color: "white" }}>S'inscrire</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
