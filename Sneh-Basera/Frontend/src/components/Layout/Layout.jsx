import { useRef } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Gallery from './Gallery'
import { GalleryContext } from './GalleryContext'
import Header from './Header'
import './Layout.css'

export default function Layout() {
  const gallery = useRef(null)

  function openGallery() {
    gallery.current.showModal()
  }

  return (
    <GalleryContext value={openGallery}>
      <Header />
      <main id="home"><Outlet /></main>
      <Footer />
      <Gallery dialog={gallery} />
    </GalleryContext>
  )
}
