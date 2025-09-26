import React from 'react'

function Footer() {
  return (
    <div>
        <footer  className="bg-gray-900 text-white py-8">
  <div  className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div  className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
     
      <div>
        <h2  className="text-xl font-bold mb-4">MyWebsite</h2>
        <p  className="text-sm text-gray-400">
          This is a sample footer made with TailwindCSS. You can add contact info, links, or anything here.
        </p>
      </div>

      <div>
        <h3  className="text-lg font-semibold mb-4">Quick Links</h3>
        <ul  className="space-y-2 text-sm text-gray-300">
          <li><a href="#"  className="hover:text-white">Home</a></li>
          <li><a href="#"  className="hover:text-white">About</a></li>
          <li><a href="#"  className="hover:text-white">Services</a></li>
          <li><a href="#"  className="hover:text-white">Contact</a></li>
        </ul>
      </div>

   
      <div>
        <h3  className="text-lg font-semibold mb-4">Follow Us</h3>
        <div  className="flex space-x-4">
          <a href="#"  className="hover:text-blue-400">Facebook</a>
          <a href="#"  className="hover:text-blue-400">Twitter</a>
          <a href="#"  className="hover:text-blue-400">Instagram</a>
        </div>
      </div>
    </div>

    <div  className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
      © 2025 MyWebsite. All rights reserved.
    </div>
  </div>
</footer>

    </div>
  )
}

export default Footer;