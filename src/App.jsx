import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import About from './components/About/About.jsx'
import Header from './components/Header/Header.jsx'
import ProjectCard from './components/ProjectCard/ProjectCard.jsx'
import Contact from './components/Contact/Contact.jsx'
import Footer from './components/Footer/Footer.jsx'

function App() {
  return (
    <div className="App">
      <Header name="Bara Chebbi" tagline="Software Engineer & Game Developer" />
      

      <About 
      bio="I'm a passionate software engineer and game developer with a strong background in creating innovative solutions. I have experience in various programming languages and frameworks, and I'm always eager to learn and take on new challenges."
      skills={["JavaScript", "React", "Node.js", "Python", "C++", "Unity"]} 
      />

      <div className="projects-grid">
        <ProjectCard
          name="Flappy Bird Clone"
          description="A simple Flappy Bird clone built with C# and Unity."
          technologies={["C#", "Unity"]} 
        />
        <ProjectCard
          name="Personal Portfolio Website"
          description="A personal portfolio website built with React and hosted on GitHub Pages."
          technologies={["React", "CSS", "GitHub Pages"]} 
        />
        <ProjectCard
          name = "To-Do List App"
          description="A simple to-do list application built with C#."
          technologies={["C#"]} 
        />
        <Contact
          email="chebbibara50@gmail.com"
          github="si-chebbi-bara"
          linkedin="Bara Chebbi"
        />
        <Footer name="Bara Chebbi" />
      </div>    


      
    </div>
  )
}

export default App
