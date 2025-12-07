// src/components/ProtectedRoute.jsx
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function ProtectedRoute({ children }) {
    const [ok, setOk] = useState(null);
    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => {
            if (!data.user) window.location.href = "/login";
            else setOk(true);
        });
    }, []);
    if (ok === null) return <p>Chargement...</p>;
    return children;
}