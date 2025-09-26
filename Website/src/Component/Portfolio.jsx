import React from 'react'
import { NavLink } from 'react-router';
import commerce from './E-commerce.webp';
import personal from './personal.webp';
import School from './School-Management.webp';
function Portfolio() {
  return (
    <>
      <section className="bg-white text-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">My Portfolio</h2>
            <p className="text-gray-600 text-lg">
              A showcase of my latest projects and creative work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-gray-100 rounded-lg shadow hover:shadow-md transition">
              <img src={commerce} alt="Project 1" className="rounded-t-lg" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">E-Commerce Website</h3>
                <p className="text-gray-600 text-sm">A modern e-commerce platform with product filtering, cart, and payment integration.</p>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg shadow hover:shadow-md transition">
              <img src={ School} alt="Project 2" className="rounded-t-lg" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">School Management System</h3>
                <p className="text-gray-600 text-sm">Full-stack solution for managing students, attendance, fees, and staff.</p>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg shadow hover:shadow-md transition">
              <img src={ personal} alt="Project 3" className="rounded-t-lg" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Portfolio Website</h3>
                <p className="text-gray-600 text-sm">Personal branding website showcasing my resume, projects, and contact form.</p>
              </div>
            </div>

          </div>

          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold mb-4">Want to Work Together?</h3>
            <p className="text-gray-600 mb-6">I'm available for freelance projects, collaborations, and full-time roles.</p>
            <NavLink to={'/Contact'} className= {({isActive})=>`${isActive?'bg-amber-200':'bg-red-600'}rounded-md px-3 py-2 text-sm font-medium  bg-orange-700 text-white`}>Contact</NavLink>
          </div>

        </div>
      </section>
    </>
  )
}

export default Portfolio
