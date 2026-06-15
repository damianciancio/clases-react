import { useContext, useEffect, useState } from 'react';
import './styles.css'
import type { New } from '../../models/new.class.ts';
import { getAll } from '../../services/newsService.ts';
import NewComponent from '../../components/NewComponent.tsx';
import { TemaContext } from '../../layouts/DefaultLayout.tsx';


export function HomeView() {

  const [pais, setPais] = useState("Argentina");
  const [newsList, setNewsList] = useState<New[]>([]);
  const [likes, setLikes] = useState(0);

  const { tema, setTema } = useContext(TemaContext);


  useEffect(() => {
    getAll({ filters: { pais } }).then(data => setNewsList(data));
  }, [pais]);

  function addLike(quantity: number = 1) {
    setLikes(likes + quantity);
  }

  return (
    <>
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
                      id={newObject.id}
                      title={newObject.title}
                      content={newObject.content}
                    />
                  )
                })
              }
              
            </section>
        </div>
    </>
  )
}
