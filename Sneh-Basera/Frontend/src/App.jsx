import RoomsPage from './pages/RoomsPage'
import DiningPage from './pages/DiningPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import MeditationPage from './pages/MeditationPage'
import JournalPage from './pages/JournalPage'
import JournalArticlePage from './pages/JournalArticlePage'
import ReviewsPage from './pages/ReviewsPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="rooms" element={<RoomsPage />} />
          <Route path="dining" element={<DiningPage />} />
          <Route path="meditation" element={<MeditationPage />} />
          <Route path="journal" element={<JournalPage />} />
          <Route path="journal/:slug" element={<JournalArticlePage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
