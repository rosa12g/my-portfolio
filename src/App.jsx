import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/layout'
import {
  Hero,
  About,
  Experience,
  Education,
  Projects,
  Contact,
  Footer,
} from './components/sections'

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  )
}

export default App
