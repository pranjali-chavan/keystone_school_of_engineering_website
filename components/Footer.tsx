import React from "react";
import axios from "axios";
import { FacebookIcon, TwitterIcon, LinkedinIcon, KeystoneLogo } from "./Icons";

const Footer: React.FC = () => {

  // Function to handle newsletter subscription
  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailInput = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;
    if (!emailInput) {
      alert("Please enter your email");
      return;
    }

    try {
      // ✅ Send email to backend
      const res = await axios.post("http://localhost:5000/api/newsletter/subscribe", {
        email: emailInput,
      });

      alert(res.data.message); // Show success message

      // ✅ Open YouTube channel in new tab
      window.open("https://youtube.com/@topengineeringcollege-keystone?si=RY78fEMiyMKHhMnB", "_blank");

      // Reset input
      (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value = "";
    } catch (err: any) {
      alert(err.response?.data?.error || "Subscription failed");
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo and Social Links */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <KeystoneLogo className="h-10 w-10 text-teal-400" />
              <h2 className="text-xl font-bold">Keystone Engineering</h2>
            </div>
            <p className="text-gray-400">
              Forging the future through innovation, education, and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Facebook">
                <FacebookIcon className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter">
                <TwitterIcon className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="LinkedIn">
                <LinkedinIcon className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Academics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Admissions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase">Contact</h3>
            <ul className="mt-4 space-y-2 text-gray-400">
              <li>
                Keystone School of Engineering <br />
                Near Handewadi Chowk, Urali Devachi, <br />
                Pune, Maharashtra 412308, India
              </li>
              <li className="pt-2">
                Email:{" "}
                <a href="mailto:admission@keystonesoe.in" className="hover:text-white">
                  admission@keystonesoe.in
                </a>
              </li>
              <li>
                Phone:{" "}
                <a href="tel:+919922887755" className="hover:text-white">
                  +91 9922887755
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase">Newsletter</h3>
            <p className="mt-4 text-gray-400">
              Stay updated with our latest news and events.
            </p>

            {/* ✅ Changed form to use handleSubscribe */}
            <form className="mt-4 flex" onSubmit={handleSubscribe}>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-l-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-400"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 bg-teal-500 hover:bg-teal-600 rounded-r-md font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Keystone College of Engineering. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
