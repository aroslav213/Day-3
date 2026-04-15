import { useEffect, useState } from "react";
import axios from "axios";
import AuthorForm from "../components/AuthorForm";

export default function Authors() {
    const [authors, setAuthors] = useState<any[]>([]);

    const loadAuthors = async () => {
        const res = await axios.get("http://localhost:3000/authors");
        setAuthors(res.data);
    };

    useEffect(() => {
        loadAuthors();
    }, []);

    return (
        <div>
            <h2>Автори</h2>

            <AuthorForm onCreated={loadAuthors} />

            <ul>
                {authors.map((a) => (
                    <li key={a.id}>{a.name}</li>
                ))}
            </ul>
        </div>
    );
}