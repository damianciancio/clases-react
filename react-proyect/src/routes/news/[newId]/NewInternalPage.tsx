import { useEffect, useState } from "react";
import { useParams } from "react-router"
import { getOneById } from "../../../services/newsService.ts";
import type { New } from "../../../models/new.class.ts";
import { ApiError } from "../../../services/api.ts";

export function NewInternalPage() {

    const { newId } = useParams();
    const [newArticle, setNewArticle] = useState<New|null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");

    useEffect(() => {
        if (newId) {
            setIsLoading(true);
            getOneById(newId)
                .then(newArticle => setNewArticle(newArticle))
                .catch(error => {
                    if (error instanceof ApiError) {
                        if (error.status === 404) {
                            setErrorMessage("Noticia inexistente");
                            return;
                        }
                    }
                    setErrorMessage("Error inesperado")
                    
                })
                .finally(() => setIsLoading(false));
        }
    }, [newId]);

    if (isLoading) {
        return (<div>Cargando...</div>)
    }
    
    if (!newArticle) {
        return (<div>{errorMessage}</div>)
    }

    return (
        <article>
            <h1>{newArticle.title}</h1>
            <h4>{newArticle.pais}</h4>
            <p>{newArticle.content}</p>
        </article>
    )   
}