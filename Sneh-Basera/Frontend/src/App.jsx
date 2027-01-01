import RoomsPage from './components/Room/RoomsPage'
import DiningPage from './components/Dining/DiningPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './components/HomePage/HomePage'
import MeditationPage from './components/Meditation/MeditationPage'
import JournalPage from './components/Journal/JournalPage'
import JournalArticlePage from './components/JournalArticle/JournalArticlePage'
import ReviewsPage from './components/Reviews/ReviewsPage'
import ContactPage from './components/ContactUs/ContactPage'
import NotFoundPage from './components/NotFound/NotFoundPage'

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
