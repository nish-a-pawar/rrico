import { MapPin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/rrico-logo.png";

const Footer = () => {
  return (
    <footer className="mt-auto bg-[#351a13] text-[#fbf7f0]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 object-contain" />
            <h3 className="brand-serif text-2xl font-semibold text-white">RRICO</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#dcd0c4]">
            Everyday essentials for the Indian home.
          </p>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
            Product
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
                <Link to="/products" className="brand-link text-[#dcd0c4] hover:text-white">
                Turmeric
                </Link>
            </li>
            <li>
              <Link to="/products" className="brand-link text-[#dcd0c4] hover:text-white">
                Raisins
              </Link>
            </li>
            <li>
              <Link to="/products" className="brand-link text-[#dcd0c4] hover:text-white">
                Fragrances
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/products" className="brand-link text-[#dcd0c4] hover:text-white">
                Products
              </Link>
            </li>
            <li>
              <Link to="/about" className="brand-link text-[#dcd0c4] hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="brand-link text-[#dcd0c4] hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
            Contact
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                className="brand-link text-[#dcd0c4] hover:text-white"
              >
                WhatsApp : 8459763568
              </a>
            </li>
            <li>
              <a
                href="#"
                className="brand-link text-[#dcd0c4] hover:text-white"
              >
                <Mail className="mr-2 inline h-4 w-4" aria-hidden="true" />
                rrico@gmail.com
              </a>
            </li>
            <li>
              <a
                href="#"
                className="brand-link text-[#dcd0c4] hover:text-white"
              >
                Instagram :galaxy_graphics_ind
              </a>
            </li>
            <li>
              <a
                href="#"
                className="brand-link text-[#dcd0c4] hover:text-white"
              >
                <MapPin className="mr-2 inline h-4 w-4" aria-hidden="true" />
                Near Pramod Dairy vishrambag , Sangli, Maharashtra 416416
              </a>
            </li>
            <li>
              <a href="/privacy" className="brand-link text-[#dcd0c4] hover:text-white">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 px-6 py-6 text-center text-sm text-[#dcd0c4]">
        &copy; {new Date().getFullYear()} BrandName. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
