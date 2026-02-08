import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">

        <div>
          <h2 className="text-2xl font-bold">
            Food<span className="text-orange-500">Lab</span>
          </h2>
          <p className="mt-4 text-white/70">
            Serving delicious food made with love and fresh ingredients.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-white/70">
            <li className="hover:text-orange-500 cursor-pointer">Home</li>
            <li className="hover:text-orange-500 cursor-pointer">Menu</li>
            <li className="hover:text-orange-500 cursor-pointer">About</li>
            <li className="hover:text-orange-500 cursor-pointer">Contact</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-white/70">
            <li>📍 New York, USA</li>
            <li>📞 +1 234 567 890</li>
            <li>✉️ info@foodhub.com</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition cursor-pointer">
              <FaFacebookF />
            </a>
            <a className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition cursor-pointer">
              <FaInstagram />
            </a>
            <a className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition cursor-pointer">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-center py-6 text-white/60 text-sm">
        © {new Date().getFullYear()} FoodLab. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
