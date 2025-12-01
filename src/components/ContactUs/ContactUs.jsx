import React from "react";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
const ContactUs = () => {
    return (
        <div>
            <div className='p-7'>
                <section className="bg-[#0d0d0d] text-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center">Contact Us</h2>

        <div className="grid md:grid-cols-2 gap-10 bg-[#1b1b1b] p-10 rounded-2xl shadow-lg border border-gray-800">

          {/* Address */}
          <div className="flex items-start gap-4">
            <MapPin className="w-7 h-7 text-gray-300" />
            <div>
              <h3 className="text-xl font-semibold">Address</h3>
              <p className="text-gray-400">605 North Kafrul, Dhaka - 1206</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-4">
            <Phone className="w-7 h-7 text-gray-300" />
            <div>
              <h3 className="text-xl font-semibold">Phone Number</h3>
              <p className="text-gray-400">01745512879</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <Mail className="w-7 h-7 text-gray-300" />
            <div>
              <h3 className="text-xl font-semibold">Email</h3>
              <p className="text-gray-400">rmrezamunshi6@gmail.com</p>
            </div>
          </div>

          {/* Website */}
          <div className="flex items-start gap-4">
            <Globe className="w-7 h-7 text-gray-300" />
            <div>
              <h3 className="text-xl font-semibold">Website</h3>
              <p className="text-gray-400">Thinkify</p>
            </div>
          </div>

        </div>
      </div>
    </section>
            </div>
            <div className="hero  min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
        <h1 className='text-5xl font-bold '>Subcribe Now</h1>
    </div>
    <div className="card bg-gray-800 w-full max-w-sm shrink-0 shadow-2xl ">
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label text-white">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <button className="btn btn-primary mt-4">Subscribe</button>
        </fieldset>
      </div>
    </div>
  </div>
            </div>
        </div>
    );
};

export default ContactUs;