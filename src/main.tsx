import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BetaApp from './BetaApp'
import PitLanePage from './PitLanePage'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PitLanePage />} />
        <Route path="/pitlane" element={<PitLanePage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
