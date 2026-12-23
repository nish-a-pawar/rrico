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
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Products</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/products/turmeric-powder" className="brand-link text-[#dcd0c4] hover:text-white">Turmeric Powder</Link></li>
            <li><Link to="/products/raisins" className="brand-link text-[#dcd0c4] hover:text-white">Raisins</Link></li>
            <li><Link to="/products/room-freshener" className="brand-link text-[#dcd0c4] hover:text-white">Room Freshener</Link></li>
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
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Enquiries</h4>
          <Link to="/contact" className="brand-link text-sm text-[#dcd0c4] hover:text-white">Contact RRICO</Link>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 px-6 py-6 text-center text-sm text-[#dcd0c4]">
        &copy; {new Date().getFullYear()} RRICO. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
