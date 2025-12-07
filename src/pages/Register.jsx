// src/pages/Register.jsx
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Register() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handle() {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) { alert(error.message); return }
        const userId = data.user.id;
        // créer le profil vendeur
        await supabase.from("vendors").insert([{ id: userId, name, phone, email }]);
        alert("Compte créé. Vérifiez votre email si demandé.");
        window.location.href = "/dashboard";
    }

    return (
        <div className="card">
            <h2>Créer un compte vendeur</h2>
            <input placeholder="Nom" onChange={e => setName(e.target.value)} />
            <input placeholder="Téléphone (WhatsApp)" onChange={e => setPhone(e.target.value)} />
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Mot de passe" onChange={e => setPassword(e.target.value)} />
            <button onClick={handle}>Créer</button>
        </div>
    )
}
