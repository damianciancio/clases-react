import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import { HomeView } from './routes/index/HomeView.tsx'
import { AddNewView } from './routes/news/add/AddNewView.tsx'
import { NewInternalPage } from './routes/news/[newId]/NewInternalPage.tsx'
import { DefaultLayout } from './layouts/DefaultLayout.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<HomeView />} />
          <Route path="/news/add" element={<AddNewView />} />
          <Route path="/news/:newId" element={<NewInternalPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
