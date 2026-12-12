import { Navigate, Route, Routes } from "react-router-dom"
import Navbar from "./sections/Navbar"
import Hero from "./sections/Hero"
import Services from "./sections/Services"
import About from "./sections/About"
import Faq from "./sections/faq/Faq"
import Results from "./sections/results/Results"
import Contact from "./sections/contact/Contact"
import Footer from "./sections/Footer"
import Admin from "./pages/Admin"

const Home = () => {
  return (
    <div className="min-h-screen overflow-hidden ">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Results />
        <Faq />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
