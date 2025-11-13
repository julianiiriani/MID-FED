import React, { useState, useEffect } from 'react';
import GalleryItem from '../components/GalleryItem';

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/db.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setGallery(data.gallery);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching gallery data:", error);
        setError('Failed to load gallery. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-pastel-blue">
        <p className="text-xl text-gray-700">Loading gallery...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-pastel-blue">
        <p className="text-xl text-red-500">{error}</p>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-64px)] bg-pastel-blue py-16 fade-in">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-poppins">My Gallery</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            A visual journey through my projects and creative endeavors.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {gallery.map(item => (
            <GalleryItem 
              key={item.id} 
              src={item.image} 
              alt={item.title || `img-${item.id}`} 
              title={item.title} 
              description={item.description} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
