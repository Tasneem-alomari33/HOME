import Link from "next/link";
import {
  Globe,
  Camera,
  Play,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0a0f1c] text-gray-300 pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand & About */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img
                src="/icons/logo.webp"
                alt="logo"
                className="w-10 h-10 object-contain brightness-0 invert"
              />

              <span className="text-2xl font-bold text-white tracking-wide">
                tasneem
              </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Discover amazing experiences around the world. Book your next
              adventure with confidence and ease.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
              >
                <Globe size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors duration-300"
              >
                <Camera size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-colors duration-300"
              >
                <Play size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-blue-500 transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/experiences"
                  className="hover:text-blue-500 transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  Experiences
                </Link>
              </li>

              <li>
                <Link
                  href="/deals"
                  className="hover:text-blue-500 transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  Special Deals
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="hover:text-blue-500 transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">
              Support
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/faq"
                  className="hover:text-blue-500 transition-colors"
                >
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="hover:text-blue-500 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="hover:text-blue-500 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/cancellation"
                  className="hover:text-blue-500 transition-colors"
                >
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-blue-500 shrink-0 mt-0.5"
                />

                <span className="text-gray-400">
                  123 Adventure Lane, Dubai, UAE
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-blue-500 shrink-0"
                />

                <span className="text-gray-400">
                  +971 50 123 4567
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-blue-500 shrink-0"
                />

                <span className="text-gray-400">
                  support@tasneem.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} tasneem booking. All rights reserved.
          </p>

          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer transition-colors">
              English (US)
            </span>

            <span className="hover:text-white cursor-pointer transition-colors">
              $ USD
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;