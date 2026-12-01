import { HashRouter, Navigate, Route, Routes } from "react-router-dom"

import { AdaDetailPage } from "@/pages/AdaDetailPage"
import { AdaIndexPage } from "@/pages/AdaIndexPage"
import { BoardPage } from "@/pages/BoardPage"
import { HomePage } from "@/pages/HomePage"
import { PatternsPage } from "@/pages/PatternsPage"

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ada" element={<AdaIndexPage />} />
        <Route path="/ada/:slug" element={<AdaDetailPage />} />
        <Route path="/patterns" element={<PatternsPage />} />
        <Route path="/boards/:slug" element={<BoardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
