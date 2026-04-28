import { useNavigate } from "react-router";
import FormNew from "../../../components/FormNew.tsx";
import type { New } from "../../../models/new.class.ts";

export function AddNewView() {

    const navigate = useNavigate();

    function handleNewNew(_createdNew: New) {
        alert('Nueva noticia creada!');
        navigate('/');
    }

    return (
        <>
            <div>
              <FormNew onNewNew={handleNewNew} />
            </div>
        </>
    )
}