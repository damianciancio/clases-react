import { useEffect, useState } from 'react';
import './App.css'
import NewComponent from './components/NewComponent';
import Sidebar from './components/Sidebar';
import FormNew from './components/FormNew';
import { getAll } from './services/newsService';
import type { New } from './models/new.class.ts';

function App() {

  const [pais, setPais] = useState("Argentina");
  const [newsList, setNewsList] = useState<New[]>([]);
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    getAll({ filters: { pais } }).then(data => setNewsList(data));
  }, [pais]);

  function addLike(quantity: number = 1) {
    setLikes(likes + quantity);
  }

  function handleNewNew(createdNew: New) {
    setNewsList(
      [
        ...newsList,
        createdNew,
      ]
    );
  }

  return (
    <>
    <nav>
        <div>
          <img id="site-logo" src="images/luna.webp" alt="La luna y la tierra" />
        </div>
        <div>
          <a href="users.html">Ver usuarios</a>
          <a href="https://www.google.com">Ver google</a>
        </div>
      </nav>
      <div id="page-container">
        <Sidebar />
        <main>
          <h1 id="page-title" >Noticias</h1>
          <div>
            <div>
              <button onClick={() => setPais("Argentina")}>Argentina</button>
              <button onClick={() => setPais("Brasil")}>Brasil</button>
            </div>
            <div>
              <span>Valor del filtro: {pais}</span>
            </div>

            <div>
              <FormNew onNewNew={handleNewNew} />
            </div>

            <div>
              <button onClick={() => addLike()} >Like</button>
            </div>
            <div>
              <button onClick={() => addLike(3)}>+3 Likes</button>
            </div>
            <div>{likes} likes</div>

            <section id="news-container">
              {
                newsList
                .map((newObject) => {
                  return (
                    <NewComponent
                      key={newObject.id}
                      title={newObject.title}
                      content={newObject.content}
                    />
                  )
                })
              }
              
            </section>
          </div>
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
    </>
  )
}

export default App
