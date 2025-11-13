import React from 'react'

export default function GalleryItem({src, alt, title, description}){
  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg group transform hover:scale-105 transition-transform duration-300">
      <img src={src} alt={alt} className="w-full h-64 object-cover"/>
      {title && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
          <div className="text-white text-center">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            {description && <p className="text-sm">{description}</p>}
          </div>
        </div>
      )}
    </div>
  )
}
