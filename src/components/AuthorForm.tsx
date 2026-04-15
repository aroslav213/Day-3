import { useForm } from "react-hook-form";
import axios from "axios";

export default function AuthorForm({ onCreated }: any) {
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data: any) => {
        data.id = Number(data.id);

        await axios.post("http://localhost:3000/authors", data);
        reset();
        onCreated();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input placeholder="ID" {...register("id")} />
            <input placeholder="Ім'я" {...register("name")} />
            <button type="submit">Додати автора</button>
        </form>
    );
}