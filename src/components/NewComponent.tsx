
export class NewData {
    title: string;
    content: string;
}

export default function NewComponent({ title, content }: NewData) {
    return (
        <article className="new">
            <h2 className="subtitle">{title}</h2>
            <p>{content}</p>
        </article>
    )
}