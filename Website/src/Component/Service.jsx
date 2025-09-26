import React from "react";
import { NavLink } from 'react-router';
export default function Service() {
  return (
    <div>
      <section  className="bg-white text-gray-800 py-16">
        <div  className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div  className="text-center mb-12">
            <h2  className="text-3xl font-bold mb-4">Our Services</h2>
            <p  className="text-gray-600 text-lg">
              We offer a range of high-quality services tailored to your needs.
            </p>
          </div>

          <div  className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div  className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition">
              <h3  className="text-xl font-semibold mb-2">Web Development</h3>
              <p  className="text-gray-600">
                Custom websites built with modern technologies for speed,
                performance, and reliability.
              </p>
            </div>

            <div  className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition">
              <h3  className="text-xl font-semibold mb-2">Mobile App Development</h3>
              <p  className="text-gray-600">
                Build responsive and engaging mobile apps for Android & iOS
                platforms.
              </p>
            </div>

            <div  className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition">
              <h3  className="text-xl font-semibold mb-2">UI/UX Design</h3>
              <p className="text-gray-600">
                We design intuitive and beautiful interfaces that enhance user
                experience.
              </p>
            </div>
          </div>

          <div  className="text-center mt-16">
            <h3  className="text-2xl font-bold mb-4">Need a Custom Service?</h3>
            <p  className="text-gray-600 mb-6">
              Let’s talk about your project and how we can help.
            </p>
             <NavLink to={'/Contact'} className= {({isActive})=>`${isActive?'bg-amber-200':'bg-red-600'}rounded-md px-3 py-2 text-sm font-medium  bg-orange-700 text-white`}>Contact</NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
