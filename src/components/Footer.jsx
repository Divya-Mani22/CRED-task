import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="footer"
      className="bg-black text-white border-t border-zinc-800 py-16 px-6"
    >

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

        {/* Logo */}
        <div>
          <h1 className="text-3xl font-bold tracking-widest mb-4">
            CRED
          </h1>

          <p className="text-zinc-400 leading-relaxed">
            premium experiences for the most trustworthy
            and creditworthy individuals.
          </p>
        </div>

        {/* About */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            About
          </h3>

          <ul className="space-y-3 text-zinc-400">

            <li className="hover:text-white cursor-pointer transition">
              Company
            </li>

            <li className="hover:text-white cursor-pointer transition">
              Careers
            </li>

            <li className="hover:text-white cursor-pointer transition">
              Press
            </li>

          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Legal
          </h3>

          <ul className="space-y-3 text-zinc-400">

            <li className="hover:text-white cursor-pointer transition">
              Privacy Policy
            </li>

            <li className="hover:text-white cursor-pointer transition">
              Terms & Conditions
            </li>

            <li className="hover:text-white cursor-pointer transition">
              Security
            </li>

          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Social
          </h3>

          <div className="flex gap-5 text-2xl text-zinc-400">

            <FaInstagram className="hover:text-white cursor-pointer transition" />

            <FaTwitter className="hover:text-white cursor-pointer transition" />

            <FaYoutube className="hover:text-white cursor-pointer transition" />

            <FaLinkedin className="hover:text-white cursor-pointer transition" />

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-zinc-800 mt-16 pt-8 text-center text-zinc-500">
        © 2026 CRED Clone. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;