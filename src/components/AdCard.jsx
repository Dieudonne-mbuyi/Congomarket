// src/components/AdCard.jsx
import { Link } from "react-router-dom";

export default function AdCard({ item }) {
    return (
        <div className="card">
            <div style={{ display: "flex", gap: 12 }}>
                <img src={item.image_url || "/placeholder.png"} alt="" style={{ width: 120, height: 90, objectFit: "cover", borderRadius: 6 }} />
                <div>
                    <h3 style={{ margin: 0 }}>{item.title}</h3>
                    <div style={{ color: "#64748b", marginTop: 6 }}>{item.city} • {item.category}</div>
                    <div style={{ color: "#065f46", fontWeight: 700, marginTop: 8 }}>{item.price} FC</div>
                    <div style={{ marginTop: 8 }}>
                        <Link to={`/annonce/${item.id}`}><button>Voir</button></Link>
                        <a style={{ marginLeft: 8 }} href={`https://wa.me/243${item.phone}`} target="_blank" rel="noreferrer"><button>WhatsApp</button></a>
                    </div>
                </div>
            </div >
        </div >
    );
}
