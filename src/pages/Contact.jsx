import React, { useEffect, useState } from 'react';

const SocialLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="flex items-center justify-center w-12 h-12 bg-white text-gray-700 rounded-full shadow-md transform hover:scale-110 hover:bg-soft-pink transition-all duration-300"
  >
    {children}
  </a>
);

export default function Contact() {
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
        console.error('Failed to load social links:', err);
        setError('Failed to load social links. Please try again later.');
        setLoading(false);
      });
  }, []);

  // Basic form state for demonstration
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend server.
    // For now, we'll just log it.
    console.log('Form submitted:', formData);
    alert('Thank you for your message! (This is a demo, no email was sent.)');
    setFormData({ name: '', email: '', message: '' }); // Clear form
  };

  return (
    <section className="min-h-[calc(100vh-64px)] bg-pastel-blue py-16 fade-in">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-poppins">Get In Touch</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            I'd love to hear from you! Feel free to reach out through the form below or connect with me on social media.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-xl">
          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-pink-500 text-white font-semibold px-8 py-3 rounded-full hover:bg-pink-600 transition-colors duration-300 shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Social Media Links */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Connect With Me</h3>
            {loading ? (
              <p className="text-gray-700">Loading social links...</p>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : (
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                {socials.instagram && (
                  <SocialLink href={socials.instagram}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" className="w-6 h-6" />
                  </SocialLink>
                )}
                {socials.facebook && (
                  <SocialLink href={socials.facebook}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" className="w-6 h-6" />
                  </SocialLink>
                )}
                {socials.whatsapp && (
                  <SocialLink href={socials.whatsapp}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-6 h-6" />
                  </SocialLink>
                )}
                {/* Add more social links as needed, e.g., LinkedIn, GitHub */}
                {/* Example for LinkedIn (assuming socials.linkedin exists in db.json) */}
                {/* {socials.linkedin && (
                  <SocialLink href={socials.linkedin}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn" className="w-6 h-6" />
                  </SocialLink>
                )} */}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}