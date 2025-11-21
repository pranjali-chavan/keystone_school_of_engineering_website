import React, { useState } from "react";
import axios from "axios";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/contact", formData);
      setStatus(res.data.message);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      console.error(err);
      setStatus("❌ Error sending message.");
    }
  };

  return (
    <div className="animate-fadeIn">
      <header className="bg-gradient-to-r from-indigo-700 to-sky-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold">Contact Us</h1>
          <p className="text-xl mt-2 text-indigo-200">
            We're here to help. Reach out to us anytime.
          </p>
        </div>
      </header>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-slate-50 p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2 px-4 rounded-md text-white bg-indigo-700 hover:bg-indigo-800"
              >
                Send Message
              </button>
            </form>

            {/* Response message */}
            {status && (
              <p className="mt-4 text-center text-indigo-700 font-semibold">
                {status}
              </p>
            )}
          </div>

          {/* Right Side */}
          <div className="space-y-8">
            
            <h2 className="text-2xl font-bold text-gray-800">
              Contact Information
            </h2>
            {/* Google Map */}
<div className="mt-8">
  <h3 className="text-xl font-semibold text-gray-800 mb-3">📌 Find Us on Map</h3>

  <div className="rounded-lg overflow-hidden shadow-lg">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.4516055518945!2d73.84985207510489!3d18.50939528258261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06d6b9a8b41%3A0x4d7083a6b097a3d8!2sKeystone%20School%20of%20Engineering!5e0!3m2!1sen!2sin!4v1707047098302!5m2!1sen!2sin"
      width="100%"
      height="260"
      style={{ border: 0 }}
      allowFullScreen={true}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</div>

            <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
  <div>
  <h3 className="text-lg font-semibold text-gray-700">📍 Address</h3>

  <a
    href="https://www.google.com/maps?q=Keystone+College+of+Engineering+Pune"
    target="_blank"
    rel="noopener noreferrer"
    className="text-indigo-700 hover:underline"
  >
     Keystone School of Engineering 
    <br />Near Handewadi Chowk, Urali Devachi, 
      <br />Pune, Maharashtra 412308,India
  </a>
</div>

  
  {/* Clickable Phone Numbers */}
  <div>
    <h3 className="text-lg font-semibold text-gray-700">📞 Phone</h3>
    <a href="tel:+919123456780" className="text-indigo-700 hover:underline block">
      +91 9922887755
    </a>
  </div>

  {/* Clickable Email */}
  <div>
    <h3 className="text-lg font-semibold text-gray-700">📧 Email</h3>

    <a
      href="mailto:contact@keystoneengineering.edu"
      className="text-indigo-700 hover:underline"
    >
      admission@keystonesoe.in
    </a>
  </div>

  <div>
    <h3 className="text-lg font-semibold text-gray-700">⏰ Office Hours</h3>
    <p className="text-gray-600">
      Monday – Saturday  
      <br />9:00 AM – 5:00 PM
    </p>
  </div>
</div>

  
</div>
            {/* (your details remain same) */}
            
            
          </div>
        
      </section>
    </div>
  );
};

export default ContactPage;
