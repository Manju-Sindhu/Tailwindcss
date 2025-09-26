import React from 'react'

function Contact() {
  return (
    <>
      <section className="bg-white text-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
            <p className="text-gray-600 text-lg">
              We'd love to hear from you! Please fill out the form below and we’ll get back to you soon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" placeholder="Your name" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" placeholder="you@example.com" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea rows="4" placeholder="Your message..." className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"></textarea>
              </div>
              <div>
                <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition">
                  Send Message
                </button>
              </div>
            </form>

            <div>
              <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
              <p className="text-gray-600 mb-4">You can also reach us through the following contact information:</p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Email:</strong> contact@mywebsite.com</li>
                <li><strong>Phone:</strong> +91 12345 67890</li>
                <li><strong>Address:</strong> 123 Main Street, Your City, India</li>
              </ul>

              <img src="image.png" alt="Contact Image" className="rounded-xl shadow-lg mt-8 w-full" />
            </div>

          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
