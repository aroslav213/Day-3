import { useForm } from "react-hook-form";
import axios from "axios";

export default function BookForm({ onCreated }: any) {
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data: any) => {
        data.id = Number(data.id);
        data.authorId = Number(data.authorId);
        data.isReserved = false;

        await axios.post("http://localhost:3000/books", data);
        reset();
        onCreated();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input placeholder="ID" {...register("id")} />
            <input placeholder="Назва" {...register("title")} />
            <input placeholder="Жанр" {...register("genre")} />
            <input placeholder="Author ID" {...register("authorId")} />
            <button type="submit">Додати книгу</button>
        </form>
    );
}