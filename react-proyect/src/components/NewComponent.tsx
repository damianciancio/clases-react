import { Link } from "react-router";

export interface NewData {
    id: number,
    title: string;
    content: string;
}

export default function NewComponent({ id, title, content }: NewData) {
    return (
        <article className="new">
            <Link to={`/news/${id}`} >
                <h2 className="subtitle">{title}</h2>
            </Link>
            <p>{content}</p>
        </article>
    )
}