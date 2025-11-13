import React, { useState, useEffect } from 'react';

export default function Footer() {
  const [socials, setSocials] = useState({});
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
        setSocials(data.socials);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load social links for footer:', err);
        setError('Failed to load social links.');
        setLoading(false);
      });
  }, []);

  return (
    <footer className="bg-white border-t border-gray-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Juliani Iriani. All Rights Reserved.
          </p>
          <div className="flex space-x-4">
            {loading ? (
              <p className="text-gray-500 text-sm">Loading social links...</p>
            ) : error ? (
              <p className="text-red-500 text-sm">{error}</p>
            ) : (
              <>
                {socials.instagram && (
                  <a href={socials.instagram} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-pink-500 transition-colors duration-300">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c-4.04.002-4.55.018-6.138.09-1.588.072-2.685.348-3.638 1.297C1.6 4.333 1.324 5.43 1.252 6.962c-.072 1.588-.088 2.098-.088 6.138s.016 4.55.088 6.138c.072 1.53.348 2.627 1.297 3.576.945.94 2.015 1.22 3.545 1.29C7.765 22.015 8.275 22 12.315 22s4.55-.015 6.138-.088c1.53-.07 2.6-.35 3.545-1.29.94-.94 1.218-2.015 1.29-3.545.072-1.588.088-2.098.088-6.138s-.016-4.55-.088-6.138c-.072-1.53-.35-2.627-1.29-3.576-.945-.94-2.015-1.22-3.545-1.29C16.865 2.015 16.355 2 12.315 2zm0 1.8c4.01.002 4.48.017 6.06.087 1.46.066 2.2.327 2.83.95.63.62.88 1.36.95 2.83.07 1.58.086 2.05.086 6.06s-.016 4.48-.086 6.06c-.07 1.47-.32 2.21-.95 2.83-.63.63-1.37.88-2.83.95-1.58.07-2.05.086-6.06.086s-4.48-.016-6.06-.086c-1.47-.07-2.21-.32-2.83-.95-.63-.63-.88-1.37-.95-2.83-.07-1.58-.086-2.05-.086-6.06s.016-4.48.086-6.06c.07-1.47.32-2.21.95-2.83.63-.63 1.37-.88 2.83-.95 1.58-.07 2.05-.086 6.06-.086zM12 6.8a5.2 5.2 0 100 10.4 5.2 5.2 0 000-10.4zm0 8.6a3.4 3.4 0 110-6.8 3.4 3.4 0 010 6.8zm6.3-8.8a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4z" clipRule="evenodd" /></svg>
                  </a>
                )}
                {socials.facebook && (
                  <a href={socials.facebook} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-pink-500 transition-colors duration-300">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                  </a>
                )}
                {socials.whatsapp && (
                  <a href={socials.whatsapp} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-pink-500 transition-colors duration-300">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.41 1.29 4.86L2 22l5.25-1.38c1.41.78 3.02 1.22 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM12.04 20.15h-.01c-1.5 0-2.96-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.13 8.13 0 01-1.26-4.38c0-4.49 3.65-8.13 8.14-8.13 2.21 0 4.29.86 5.75 2.32s2.32 3.54 2.32 5.75c0 4.49-3.65 8.13-8.13 8.13zm4.43-6.15c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.63-1.2-1.41-1.34-1.65-.14-.24-.01-.37.11-.48.1-.1.22-.26.33-.39.11-.12.14-.2.2-.34.06-.14.03-.26-.01-.38-.05-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.42h-.47c-.16 0-.42.06-.64.3.22.24-.84 1.02-.84 2.48s.86 2.88.98 3.08c.12.2.69.98 1.68 1.48.98.5 1.29.4 1.52.38.24-.02.77-.31.88-.62.11-.3.11-.56.08-.62-.03-.06-.15-.1-.3-.18z" /></svg>
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
