import React from 'react';
import image from './image.png';

function Home() {
  return (
    <>
      <header>
        <div className="flex flex-col-reverse md:flex-row bg-gray-200  justify-evenly items-center p-6">
          <div className="flex flex-col max-w-xl md:w-1/2   justify-center space-y-4 ">
            <p className="text-orange-600 font-semibold opacity-70">Get Every Single Solution</p>
            <p className="text-4xl font-medium text-blue-950">I'm Designer</p>
            <p className="text-4xl font-medium text-blue-950">Haris F.Watson</p>
            <p className="text-gray-500 text-base mt-4">
              jhorem rfpsum golor sidt amet. consectetur adipiscing elit eiusmod
              incididunt utcjg labore bet dolore magna aliqua. Quis ipsum suspendisse
              ultrices gravida.
            </p>
            <div className="flex gap-4">
              <button className="bg-orange-600 rounded-md font-medium px-4 py-2 text-sm text-white">Learn More</button>
              <button className="rounded-md font-medium px-5 py-2 text-sm border border-orange-300">Hire Me</button>
            </div>
          </div>

          <div className="flex justify-center md:w-1/2 w-full mb-6 md:mb-0  ">
            <img className="w-full max-w-md object-contain h-full" src={image} alt="Your Company" />
          </div>
        </div>
      </header>
      <section>
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 py-12 px-4 font-medium text-2xl text-center">
          <div className="flex flex-col">
            <p>Designing With Passion While</p>
            <p>Exploring The World.</p>
          </div>
          <div className="flex flex-col">
            <p>Any Type of Query</p>
            <p>& Discussion.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
