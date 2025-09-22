import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Footer from './components/Footer'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
// import Chatbot from './components/Chatbot'
import ChatWidget from './components/ChatWidget'
import AllProjects from './pages/AllProjects'

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Portfolio />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
      <ChatWidget />
    </>
  )
}

export default Home
export { AllProjects }