import React from 'react'

import { NavLink } from 'react-router';

function GetButton() {
  return (
    <>
<div>
  <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
  <p className="text-gray-600 mb-4">You can also reach us through the following contact information:</p>
  <ul className="space-y-2 text-gray-700">
    <li><strong>Email:</strong> contact@mywebsite.com</li>
    <li><strong>Phone:</strong> +91 12345 67890</li>
    <li><strong>Address:</strong> 123 Main Street, Your City, India</li>
  </ul>
  <img alt="Contact Image" className="rounded-xl shadow-lg mt-8 w-full" />
</div>


<div className="mt-16 text-center md:col-span-2">
  <p className="text-lg text-gray-700 mb-4">Have any questions? We're here to help.</p>
  <NavLink to={'/'} className= {({isActive})=>`${isActive?'bg-amber-200':'bg-red-600'}rounded-md px-3 py-2 text-sm font-medium  bg-orange-700 text-white`}>click me</NavLink>
</div>

    </>
  )
}

export default GetButton