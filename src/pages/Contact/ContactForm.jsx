import React, { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { TbBrandWhatsapp } from "react-icons/tb";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      const response = await fetch("https://twb.workbrink.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Something went wrong!");
      }

      setSuccess("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="px-4 sm:px-12 container mx-auto">
      <div className="sm:p-8 md:p-12">
        <div className="mt-12">
          <h2 className="text-primary mb-4 text-center font-nunito font-extrabold text-4xl">
            Have any Questions?
          </h2>
          {/* <p className="text-gray-custom mb-8 text-center font-montserrat text-[17px]">
            Lorem ipsum dolor sit amet consectetur. Sed metus purus nunc
          </p> */}
        </div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 sm:gap-28 gap-4">
          <div>
            <form onSubmit={handleSubmit} className="w-full">
              <div className="mb-6">
                <label htmlFor="name" className="block text-primary mb-2 font-nunito font-bold">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-full border border-gray-border focus:ring-1 focus:ring-primary"
                  placeholder="Eric"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-primary mb-2 font-nunito font-bold">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-full border border-gray-border focus:ring-1 focus:ring-primary"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-primary mb-2 font-nunito font-bold">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-6 h-60 rounded-[1.75rem] border border-gray-border focus:ring-1 focus:ring-primary"
                  placeholder="Type Your Message"
                  required
                />
              </div>

              {error && <p className="text-red-500">{error}</p>}
              {success && <p className="text-green-500">{success}</p>}

              <div className="flex items-center justify-between gap-4 md:justify-start mt-8">
                <button
                  type="submit"
                  className="bg-secondary text-primary px-6 py-3 rounded-full hover:bg-[#d4a656] transition-colors font-nunito font-bold"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send a Message"}
                </button>
              </div>
            </form>
          </div>
          <div className="flex flex-col">
            <div className="sm:space-y-16 space-y-6 mt-12">
              {/* <div className="flex items-center gap-4 sm:mt-4 mt-8">
                <div className="bg-secondary p-3 rounded-full">
                  <FaMapMarkerAlt className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-primary">211 Lehner Valleys Apt. 287, Harrisstad</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-secondary p-3 rounded-full">
                  <FaPhoneAlt className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-primary">+1-896-882-3255</p>
                </div>
              </div> */}

              <div className="flex items-center gap-4">
                <div className="bg-secondary p-3 rounded-full">
                  <IoMdMail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-primary">TerpWatch@gmail.com</p>
                </div>
                
              </div>
                {/* Social Media Links on larger screens */}
                <div className="hidden md:flex gap-4 mt-8">
                <a
                  href="#"
                  className="bg-primary p-3 rounded-full transition-colors"
                >
                  <FaFacebookF className="w-6 h-6 text-secondary" />
                </a>
                <a
                  href="#"
                  className="bg-primary p-3 rounded-full transition-colors"
                >
                  <FaTwitter className="w-6 h-6 text-secondary" />
                </a>
                <a
                  href="https://www.instagram.com/terpwatch/"
                  className="bg-primary p-3 rounded-full transition-colors"
                >
                  <FaInstagram className="w-6 h-6 text-secondary" />
                </a>
                <a
                  href="#"
                  className="bg-primary p-3 rounded-full transition-colors"
                >
                  <TbBrandWhatsapp className="w-6 h-6 text-secondary" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
