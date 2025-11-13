import React, { useState, useEffect } from 'react';

export default function About() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch('/db.json')
      .then(response => response.json())
      .then(data => setProfile(data.profile))
      .catch(error => console.error("Error fetching profile data:", error));
  }, []);

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-pastel-blue">
        <p className="text-xl text-gray-700">Loading profile...</p>
      </div>
    );
  }

  const personalityTraits = profile.personality ? profile.personality.split(', ') : [];

  return (
    <section className="min-h-[calc(100vh-64px)] bg-pastel-blue py-16 fade-in">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-poppins">About Me</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Discover my journey, passions, and what drives me in the world of web development.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Profile Image */}
            <div className="flex-shrink-0">
              <img 
                src="/images/profile.jpg" 
                alt={profile.name} 
                className="w-48 h-48 object-cover rounded-full shadow-lg border-4 border-soft-pink"
              />
            </div>

            {/* Main Description */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-bold text-gray-800 mb-2 font-poppins">{profile.name}</h3>
              <p className="text-xl text-gray-600 mb-4 font-poppins">{profile.nickname}</p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {profile.description}
              </p>
              
              {personalityTraits.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-800 text-xl mb-3">Personality Traits:</h4>
                  <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    {personalityTraits.map((trait, index) => (
                      <span 
                        key={index} 
                        className="bg-soft-pink text-pink-800 text-sm font-medium px-4 py-2 rounded-full shadow-md"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
