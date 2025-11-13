import React from 'react'

export default function SkillCard({ title, children }){
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform duration-300">
      <h4 className="text-xl font-bold text-gray-800 mb-4">{title}</h4>
      <div>{children}</div>
    </div>
  )
}
