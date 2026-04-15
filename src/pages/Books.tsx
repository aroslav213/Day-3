import { useEffect, useState } from "react";
import axios from "axios";
import BookForm from "../components/BookForm";

export default function Books() {
    const [books, setBooks] = useState<any[]>([]);

    const loadBooks = async () => {
        const res = await axios.get("http://localhost:3000/books");
        setBooks(res.data);
    };

    useEffect(() => {
        loadBooks();
    }, []);

    return (
        <div>
            <h2>Книги</h2>

            <BookForm onCreated={loadBooks} />

            <ul>
                {books.map((b) => (
                    <li key={b.id}>
                        {b.title} ({b.genre})
                    </li>
                ))}
            </ul>
        </div>
    );
}