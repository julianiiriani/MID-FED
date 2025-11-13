import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-pastel-blue py-10 fade-in"> {/* Adjusted min-h for fixed navbar */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-12">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <img 
            src="public/images/profile.jpg" 
            alt="Juliani Iriani" 
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-xl transition-transform duration-300 hover:scale-105 border-4 border-white"
          />
        </div>

        {/* Text Content */}
        <div className="text-center md:text-left max-w-lg">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 font-poppins leading-tight">
            Hello, I am <span className="block text-red-600">Juliani Iriani</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-6 font-poppins">
            I'm a dedicated <span className="font-semibold">Frontend Developer</span> who thrives on the creative process, turning sharp <span className="font-bold text-gray-800">design concepts</span> into clean, intuitive code. I love building things! Outside of development, I enjoy the finer details of life—like cheering for <span className="font-bold text-gray-800">Scuderia Ferrari</span> in F1, a huge fan of <span className="font-bold text-gray-800">Taylor Swift</span>, and i love to Nap. And yes, I am absolutely obsessed with the color <span className="font-bold text-gray-800">red</span>.
          </p>
          <div className="flex justify-center md:justify-start space-x-4">
            <Link 
              to="/about" 
              className="bg-red-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-red-700 transition-colors duration-300 shadow-lg"
            >
              Learn More
            </Link>
            <Link 
              to="/contact" 
              className="border border-red-600 text-red-600 font-semibold px-8 py-3 rounded-full hover:bg-red-600 hover:text-white transition-colors duration-300 shadow-lg"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
