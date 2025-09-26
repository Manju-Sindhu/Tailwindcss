

import image from './image.png';
function About() {
  return (
    <>
 <section className="bg-white text-gray-800 py-16">
  <div  className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div  className="text-center mb-12">
      <h2  className="text-3xl font-bold mb-4">About Us</h2>
      <p  className="text-gray-600 text-lg">
        Learn more about our mission, vision, and the team behind the work.
      </p>
    </div>

    <div  className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      <div>
        <h3 className="text-2xl font-semibold mb-4">Who We Are</h3>
        <p  className="text-gray-700 leading-relaxed mb-4">
          We are a team of dedicated professionals committed to delivering high-quality solutions. Our passion drives us to create impactful digital experiences and innovative products.
        </p>
        <p  classNames="text-gray-700 leading-relaxed">
          Since our founding, we have helped countless organizations streamline operations and enhance their online presence.
        </p>
      </div>

   
      <div>
        <img src={image} alt="About Us Image" class="rounded-xl shadow-lg w-full" />
      </div>
    </div>

   
    <div  className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <h4  className="text-xl font-bold mb-2">Our Mission</h4>
        <p  className="text-gray-600">
          To empower businesses and individuals through innovative digital solutions.
        </p>
      </div>
      <div>
        <h4  className="text-xl font-bold mb-2">Our Vision</h4>
        <p  className="text-gray-600">
          To be a global leader in digital transformation, setting standards for creativity and efficiency.
        </p>
      </div>
    </div>
    
  </div>
</section>

    </>
  )
}
export default About;
