import React from 'react'
import { createRoot } from 'react-dom/client'
import '../css/app.css'

import Navbar from './components/Navbar.jsx'
import About from './About.jsx'
import Education from './Education.jsx'
import Skills from './Skills.jsx'
import Experience from './Experience.jsx'
import Project from './Project.jsx'
import Certification from './Certification.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'

createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <Navbar />
    <About />
    <Education />
    <Skills />
    <Experience />
    <Project />
    <Certification />
    <Contact />
    <Footer />
  </React.StrictMode>
)
