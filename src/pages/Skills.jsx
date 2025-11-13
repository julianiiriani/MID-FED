import React, { useEffect, useState } from 'react';
import SkillCard from '../components/SkillCard';

function Stars({ n }) {
  return <span className="text-yellow-500">{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>;
}

export default function Skills() {
  const [skills, setSkills] = useState({ tech: [], languages: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/db.json')
      .then(res => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then(data => {
        setSkills(data.skills);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load skills:', err);
        setError('Failed to load skills. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-pastel-blue">
        <p className="text-xl text-gray-700">Loading skills...</p>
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-poppins">My Skills</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and language proficiencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <SkillCard title="Tech & Design">
            <ul className="space-y-4 text-gray-700">
              {skills.tech.map((t, i) => (
                <li key={i} className="flex items-center text-lg">
                  <svg className="w-6 h-6 text-pink-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  {t}
                </li>
              ))}
            </ul>
          </SkillCard>

          <SkillCard title="Languages">
            <ul className="space-y-4">
              {skills.languages.map((l, idx) => (
                <li key={idx} className="flex items-center justify-between text-lg">
                  <span className="text-gray-700">{l.name}</span>
                  <Stars n={l.level} />
                </li>
              ))}
            </ul>
          </SkillCard>
        </div>
      </div>
    </section>
  );
}
