import React from 'react';


const Footer = () => {

  return (
    <footer className="bg-gray-100 text-gray-700 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <h3 className="text-sm font-bold text-black mb-4 uppercase">Popular Locations</h3>
            <ul className="text-sm space-y-2 text-gray-600">
              <li>Kolkata</li>
              <li>Mumbai</li>
              <li>Chennai</li>
              <li>Pune</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-black mb-4 uppercase">Trending Locations</h3>
            <ul className="text-sm space-y-2 text-gray-600">
              <li>Bhubaneshwar</li>
              <li>Hyderabad</li>
              <li>Chandigarh</li>
              <li>Nashik</li>
              
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-black mb-4 uppercase">About Us</h3>
            <ul className="text-sm space-y-2 text-gray-600">
              <li>Tech@OLX</li>
              <li>Careers</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-black mb-4 uppercase">OLX</h3>
            <ul className="text-sm space-y-2 text-gray-600">
              <li>Blog</li>
              <li>Help</li>
              <li>Sitemap</li>
              <li>Legal & Privacy information</li>
              <li>Vulnerability Disclosure Program</li>
              

            </ul>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-black mb-4 uppercase">Follow Us</h3>

              <div className="flex items-center gap-3 mb-4">
                {/* Simple circular icon buttons */}
                <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.34 2 1.87 6.48 1.87 12.07c0 4.96 3.58 9.07 8.26 9.85v-6.97H7.9v-2.88h2.23V9.21c0-2.2 1.32-3.41 3.34-3.41.97 0 1.99.17 1.99.17v2.18h-1.12c-1.1 0-1.44.68-1.44 1.37v1.66h2.45l-.39 2.88h-2.06v6.97C18.42 21.14 22 17.03 22 12.07z" fill="#3b5998"/></svg>
                </a>

                <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="5" stroke="#E1306C" strokeWidth="1.5"/><path d="M16.5 7.5h.01" stroke="#E1306C" strokeWidth="1.5" strokeLinecap="round"/><path d="M12 8.5c-1.93 0-3.5 1.57-3.5 3.5s1.57 3.5 3.5 3.5 3.5-1.57 3.5-3.5S13.93 8.5 12 8.5z" stroke="#E1306C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>

                <a href="#" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 8s-.2-1.4-.8-2c-.8-.8-1.7-.8-2.1-.9C15.4 4.8 12 4.8 12 4.8h0s-3.4 0-6.9.3c-.4 0-1.3.1-2.1.9C2.2 6.6 2 8 2 8S1.8 9.7 1.8 11.4v1.2C1.8 15.3 2 17 2 17s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.2 6.6.3 6.6.3s3.4 0 6.9-.3c.4 0 1.3-.1 2.1-.9.6-.6.8-2 .8-2v-1.6c0-1.7-.2-3.4-.2-3.4z" stroke="#FF0000" strokeWidth="0" fill="#FF0000"/><path d="M10 14.5l4.5-2.5L10 9.5v5z" fill="#fff"/></svg>
                </a>

                <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.24 8h4.48V23H.24zM8.24 8h4.29v2.06h.06c.6-1.14 2.07-2.34 4.27-2.34 4.57 0 5.41 3.01 5.41 6.92V23h-4.48v-6.71c0-1.6-.03-3.66-2.23-3.66-2.24 0-2.59 1.75-2.59 3.54V23H8.24V8z" fill="#0A66C2"/></svg>
                </a>
              </div>
            </div>

            <div className="mt-4 sm:mt-0">
              <a href="#" className="inline-flex items-center gap-3 bg-[#1f4f7a] text-white px-3 py-2 rounded-md shadow mb-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 10v4l3-2-3-2z" fill="#fff"/></svg>
                <span className="text-sm">Get it on Google Play</span>
              </a>

              <a href="#" className="inline-flex items-center gap-3 bg-[#0a2540] text-white px-3 py-2 rounded-md shadow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2c-2.2 0-4 1.8-4 4 0 1.1.5 2.1 1.3 2.8C9.2 9.4 8.7 10.6 8.7 12c0 2 1.6 3.6 3.6 3.6 2 0 3.6-1.6 3.6-3.6 0-1.4-.5-2.6-1.4-3.2.8-.7 1.3-1.7 1.3-2.8 0-2.2-1.8-4-4-4z" fill="#fff"/></svg>
                <span className="text-sm">Download on the App Store</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center">
          <div>© {new Date().getFullYear()} OLX — All rights reserved</div>
          <div className="mt-2 sm:mt-0">Made with ♥ for local communities</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
