import { HashRouter, Navigate, Route, Routes } from "react-router-dom"

import { BoardPage } from "@/pages/BoardPage"
import { HomePage } from "@/pages/HomePage"

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/boards/:slug" element={<BoardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
