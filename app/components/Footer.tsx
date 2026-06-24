export default function Footer() {
  return (
    <footer className="bg-[#050816] border-t border-purple-500/20">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-4">
              MARNET
            </h3>

            <p className="text-gray-400 leading-7">
              Marnet Technologies delivers innovative digital marketing,
              web development, email marketing and brand promotion
              solutions to help businesses grow online.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xl font-semibold mb-5">
              Services
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>Digital Marketing</li>
              <li>Web Development</li>
              <li>Email Marketing</li>
              <li>Brand & Event Promotion</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xl font-semibold mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>Home</li>
              <li>About Us</li>
              <li>Portfolio</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xl font-semibold mb-5">
              Contact Us
            </h4>

            <div className="space-y-4 text-gray-400">
              <p>📧 info@marnettechnologies.com</p>
              <p>📞 +91 9876543210</p>
              <p>📍 Hyderabad, Telangana, India</p>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-purple-500/20 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500 text-sm">
            © 2026 Marnet Technologies. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-cyan-400">
              Facebook
            </a>

            <a href="#" className="text-gray-400 hover:text-cyan-400">
              Instagram
            </a>

            <a href="#" className="text-gray-400 hover:text-cyan-400">
              LinkedIn
            </a>
          </div>

        </div>

      </div>

    </footer>
  );
}