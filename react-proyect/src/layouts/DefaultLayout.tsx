import { Link, NavLink, Outlet } from "react-router"
import Sidebar from "../components/Sidebar.tsx"
import { createContext, useState, type Context } from "react";

const TemaContext: any = createContext(null);

export {
    TemaContext
}

export function DefaultLayout() {

    const [tema, setTema] = useState('light');

    return (
        <>
            <TemaContext.Provider value={{ tema, setTema }}> 
                <nav>
                    <div>
                        <Link to="/">
                            <img id="site-logo" src="images/luna.webp" alt="La luna y la tierra" />
                        </Link>
                    </div>
                    <div className="nav-links">
                        <NavLink to="/">Inicio</NavLink>
                        <NavLink to="/news/add">Nueva Noticia</NavLink>
                        <button onClick={() => setTema(tema === 'light' ? 'dark' : 'light')}>
                            Cambiar a {tema === 'light' ? 'oscuro' : 'claro'}
                        </button>
                    </div>
                </nav>
                <div id="page-container">
                    <Sidebar />
                    <main>
                        <Outlet />
                    </main>
                    <aside id="link-list-container">
                        <h2 className="subtitle">Lista de enlaces</h2>
                        <a href="https://www.google.com">Google</a>
                        <a href="https://www.facebook.com">Facebook</a>
                        <div className="chat-container">
                        <button>Chat!</button>
                        </div>
                    </aside>
                </div>
                <footer>
                    <p>Copyright 2026 DSW</p>
                </footer>
            </TemaContext.Provider>
        </>
    )
}