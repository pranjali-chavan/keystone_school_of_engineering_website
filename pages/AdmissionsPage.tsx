import React, { useState } from "react";
import axios from "axios";

const AdmissionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"procedure" | "documents">("procedure");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [openForm, setOpenForm] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    branch: "",
    message: "",
  });

  const steps = [
    { step: 1, title: "Appear for Entrance Exams", desc: "Appear for MHT-CET or JEE Mains examination to qualify for the admission process." },
    { step: 2, title: "Register for CAP", desc: "Register for CAP through the official CET Cell portal." },
    { step: 3, title: "Document Verification", desc: "Submit required documents at designated FC centers." },
    { step: 4, title: "Merit List & Grievances", desc: "Check the merit list and file grievances if needed." },
    { step: 5, title: "Option Form Filling", desc: "Fill preferences for colleges and branches carefully." },
    { step: 6, title: "Seat Allotment", desc: "View the allotted seat for CAP rounds." },
    { step: 7, title: "Accept & Report", desc: "Report to the institute with documents & fees." },
  ];

  const faq = [
    { q: "What is the eligibility for engineering admission?", a: "A valid score in MHT-CET or JEE Mains with required PCM marks." },
    { q: "Is there an institute-level quota?", a: "Yes, 20% seats are available under institute-level admissions." },
    { q: "What documents are required for CAP?", a: "Aadhaar, SSC/HSC marksheets, CET/JEE scorecard, caste certificate if applicable." },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  // Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/enquiry", formData);
      alert(res.data.message);
      setFormData({ name: "", email: "", phone: "", branch: "", message: "" });
      setOpenForm(false);
    } catch (err: any) {
      alert(err.response?.data?.error || "Submission failed");
    }
  };

  return (
    <div className="animate-fadeIn">
      <header className="bg-gradient-to-r from-indigo-700 to-sky-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold">Admissions</h1>
          <p className="text-xl mt-2 text-indigo-200">Begin your journey at Keystone College of Engineering.</p>
        </div>
      </header>

      <br /> <br />

      {/* GRID 2 COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT — Admission Steps */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Admission Procedure</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {steps.map((s) => (
              <div key={s.step} className="bg-white shadow-md rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-all duration-300 animate-fadeIn">
                <div className="text-indigo-700 font-bold text-lg">Step {s.step}</div>
                <h3 className="font-bold text-gray-800">{s.title}</h3>
                <p className="text-gray-600 mt-1 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Tabs */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Admission Details</h2>

          {/* TABS */}
          <div className="flex space-x-3 mb-6">
            <button
              onClick={() => setActiveTab("procedure")}
              className={`px-5 py-2 rounded-lg font-semibold border ${activeTab === "procedure" ? "bg-indigo-600 text-white" : "bg-white text-gray-700"}`}
            >
              Procedure
            </button>

            <button
              onClick={() => setActiveTab("documents")}
              className={`px-5 py-2 rounded-lg font-semibold border ${activeTab === "documents" ? "bg-indigo-600 text-white" : "bg-white text-gray-700"}`}
            >
              Documents
            </button>
          </div>

          {/* TAB CONTENT */}
          <div className="bg-white shadow-md rounded-xl p-6 border animate-fadeIn">
            {activeTab === "procedure" && (
              <div>
                <h3 className="text-xl font-bold text-indigo-700 mb-2">Admission Procedure Overview</h3>
                <p className="text-gray-700">
                  Engineering admissions are conducted through CAP by the CET Cell.
                  Students must register online and complete document verification to
                  participate in seat allotment rounds.
                </p>
              </div>
            )}

            {activeTab === "documents" && (
              <div>
                <h3 className="text-xl font-bold text-indigo-700 mb-2">Required Documents</h3>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>SSC & HSC Marksheet</li>
                  <li>MHT-CET / JEE Scorecard</li>
                  <li>Leaving Certificate</li>
                  <li>Nationality / Domicile Certificate</li>
                  <li>Caste Certificate (if applicable)</li>
                </ul>
                <a
                  href="\components\brochure.pdf"
                  download
                  className="inline-block mt-4 px-5 py-2 bg-indigo-700 text-white rounded-lg shadow hover:bg-indigo-800 transition"
                >
                  📄 Download Admission Brochure
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faq.map((item, index) => (
            <div key={index} onClick={() => toggleFAQ(index)} className="border rounded-xl p-4 shadow cursor-pointer bg-white">
              <div className="flex justify-between">
                <h3 className="text-lg font-medium">{item.q}</h3>
                <span className="text-xl font-bold">{openFAQ === index ? "−" : "+"}</span>
              </div>
              <div className={`transition-all duration-500 overflow-hidden ${openFAQ === index ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                <p className="text-gray-700">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Begin Admission Button */}
      <div className="text-center mt-10"> <br/> 
        <button onClick={() => setOpenForm(true)} className="px-6 py-3 bg-indigo-700 text-white rounded-xl shadow hover:bg-indigo-800 transition">
          Begin Your Admission Today
        </button> <br/> <br/>
      </div>

      {/* Admission Enquiry Form Modal */}
      {openForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative animate-fadeIn">
            <button onClick={() => setOpenForm(false)} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl font-bold">
              ×
            </button>

            <h2 className="text-2xl font-bold text-indigo-700 mb-4 text-center">Admission Enquiry Form</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-700">Your Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border rounded px-3 py-2 mt-1" placeholder="Enter your full name" required />
              </div>
              <div>
                <label className="block text-gray-700">Your Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border rounded px-3 py-2 mt-1" placeholder="Enter your email" required />
              </div>
              <div>
                <label className="block text-gray-700">Your Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full border rounded px-3 py-2 mt-1" placeholder="Enter your phone number" required />
              </div>
              <div>
                <label className="block text-gray-700">Select Branch of Interest</label>
                <select name="branch" value={formData.branch} onChange={handleChange} className="w-full border rounded px-3 py-2 mt-1" required>
                  <option value="">-- Select Branch --</option>
                  <option value="cse">Computer Science & Engineering</option>
                  <option value="ece">Electronics & Communication</option>
                  <option value="mech">Mechanical Engineering</option>
                  <option value="civil">Civil Engineering</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700">Your Message / Query</label>
                <textarea name="message" value={formData.message} onChange={handleChange} className="w-full border rounded px-3 py-2 mt-1" placeholder="Type your query here" rows={4}></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="px-6 py-2 bg-indigo-700 text-white rounded-xl shadow hover:bg-indigo-800 transition">
                  Submit Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fade-in Animation */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease forwards;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default AdmissionsPage;
