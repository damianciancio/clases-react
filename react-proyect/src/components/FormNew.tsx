import { useRef } from "react";
import { createNew } from "../services/newsService.ts";
import type { New } from "../models/new.class.ts";

interface FormNewProps {
    onNewNew: (createdNew: New) => void;
}


export default function FormNew({ onNewNew }: FormNewProps) {
    const titleRef = useRef(null);

    function handleSubmit(event: any) {
        event.preventDefault();
        
        const title = event.target.title.value;
        const content = event.target.content.value;
        const pais = event.target.pais.value;

        // Validacion
        
        createNew(title, content, pais).then(newNew => {
            console.log('Noticia creada:', newNew);
            onNewNew(newNew);
        }).catch(error => {
            console.error('Error al crear la noticia:', error);
        });

        event.target.reset();
    }

    return (
        <form id="form-new" onSubmit={handleSubmit}>
            <h2 className="subtitle">Formulario de nueva noticia</h2>
            <div className="form-group">
                <label htmlFor="title">Título:</label>
                <input type="text" id="title" name="title" required ref={titleRef} />
            </div>
            <div className="form-group">
                <label htmlFor="content">Contenido:</label>
                <textarea id="content" name="content" required></textarea>
            </div>
            <div className="form-group">
                <label htmlFor="pais">Pais:</label>
                <select id="pais" name="pais" required>
                    <option value="Argentina">Argentina</option>
                    <option value="Brasil">Brasil</option>
                </select>
            </div>
            <button type="submit">Enviar</button>
        </form>
    )    
}