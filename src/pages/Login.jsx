// src/pages/Login.jsx
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handle() {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) { alert(error.message); return }
        window.location.href = "/dashboard";
    }

    return (
        <div className="card">
            <h2>Connexion</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Mot de passe" onChange={e => setPassword(e.target.value)} />
            <button onClick={handle}>Se connecter</button>
        </div>
    )
}
