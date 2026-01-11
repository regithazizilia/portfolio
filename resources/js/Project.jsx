import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'
import axios from 'axios'
import ImageSlider from './ImageSlider.jsx'

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.2 })
  const [activeProject, setActiveProject] = useState(null)
  const baseImgUrl = 'http://localhost:8000/storage'
  const [projects, setProjects] = useState([])

  useEffect(() => {
    axios.get('http://localhost:8000/api/projects')
      .then((response) => {
        setProjects(response.data)
      })
      .catch(err => console.error(err))
  }, [])

  useEffect(() => {
    if (activeProject) {
      console.log('image_path:', activeProject.image_path)
      console.log('isArray:', Array.isArray(activeProject.image_path))
    }
  }, [activeProject])


  return (
    <section
      id="projects"
      ref={ref}
      className="scroll-mt-32 px-6 sm:px-20 lg:px-40 py-24 bg-main text-white"
    >
      <div
        className={`transition-all duration-1000 ease-out transform ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
      >
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">PROJECTS</h2>

        {/* GRID */}
{/* GRID */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {projects.map(project => (
    <div
      key={project.id}
      className="relative cursor-pointer group"
      onClick={() => setActiveProject(project)}
    >
      {/* Animated Border - 2 layer untuk efek depth */}
      <div className="absolute -inset-0.5 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        {/* Layer 1 - Main rotation */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-50 via-pink-100 to-pink-200 animate-spin-slow"></div>
        
        {/* Layer 2 - Reverse rotation untuk efek keren */}
        <div className="absolute inset-[2px] bg-gradient-to-r from-pink-200 via-pink-200 to-pink-200 rounded-2xl animate-spin-slow-reverse"></div>
      </div>

      {/* Main Card */}
      <div className="relative bg-grid rounded-2xl overflow-hidden m-0.5">
        <img
          src={`${baseImgUrl}/${project.thumbnail}`}
          className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="p-4">
          <h3 className="text-xl font-semibold mb-4">{project.name}</h3>
          <span className="text-xs bg-grid2 px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>
      </div>
    </div>
  ))}
</div>
</div>
      {/* ===== MODAL DETAIL ===== */}
      {activeProject && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-grid rounded-xl w-full max-w-2xl my-4 relative">

            {/* CLOSE BUTTON */}
            <button
              className="absolute top-2 right-2 text-white text-xl font-bold hover:text-red-400 z-20"
              onClick={() => setActiveProject(null)}
            >
              ✕
            </button>

            {/* CONTENT */}
            <div className="p-4 sm:p-6">
              <h3 className="text-xl font-bold mb-1">{activeProject.name}</h3>
              <span className="inline-block text-xs bg-grid2 px-2 py-0.5 rounded-full mb-3">
                {activeProject.category}
              </span>

              <p className="text-white text-sm mb-3 whitespace-pre-line">
                {activeProject.desc}
              </p>

              <p className="text-white text-sm mb-3">
                <span className="font-medium">Tech:</span> {activeProject.tech}
              </p>

              {activeProject?.github_url && (
                <a
                  href={activeProject.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-100 hover:underline text-sm mb-4 inline-block"
                >
                  View GitHub →
                </a>
              )}


              {/* SLIDER FOTO */}
              {activeProject.image_path && (
                <ImageSlider
                  images={
                    Array.isArray(activeProject.image_path)
                      ? JSON.parse(activeProject.image_path[0])
                      : JSON.parse(activeProject.image_path)
                  }
                  baseImgUrl={baseImgUrl}
                />
              )}

            </div>
          </div>
        </div>
      )}
    </section>
  )
}
