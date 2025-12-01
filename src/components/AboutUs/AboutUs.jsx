import React from "react";
import { Code, Star, Rocket, Users } from "lucide-react";
const AboutUs = () => {
    return  (
    <section className="bg-[#0a0a0a] text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Owner Image */}
        <div className="relative group">
          <img
            src="https://i.ibb.co/S7489GJ8/515438760-731365002948437-245961020249452323-n.jpg" // Change to your owner photo
            alt="Owner"
            className="rounded-3xl shadow-xl w-full h-[420px] object-cover border border-gray-800 transform group-hover:scale-105 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-3xl"></div>
          <p className="absolute bottom-5 left-5 text-xl font-semibold">
            Rezaul Munshi — Founder & CEO
          </p>
        </div>

        {/* About Text Section */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-[#3b82f6]">Thinkify</span>
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
            Thinkify is a next–generation IT education platform dedicated to
            empowering learners with world-class technology skills. We offer
            premium professional courses in Web Development, Machine Learning,
            Digital Marketing, SEO, Video Editing and many more — designed with
            industry-level projects and real-world applications.
          </p>

          <p className="text-gray-300 leading-relaxed mb-8">
            Our mission is to prepare students for global opportunities by
            delivering practical, high-value training that helps them grow,
            build, and succeed. Whether you're a beginner or a professional —
            Thinkify makes you future-ready.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#131313] p-6 rounded-2xl border border-gray-800 hover:border-[#3b82f6] transition-all">
              <Code className="w-10 h-10 text-[#3b82f6] mb-3" />
              <h3 className="text-xl font-semibold mb-1">10+ Premium Courses</h3>
              <p className="text-gray-400 text-sm">From coding to marketing.</p>
            </div>

            <div className="bg-[#131313] p-6 rounded-2xl border border-gray-800 hover:border-[#3b82f6] transition-all">
              <Rocket className="w-10 h-10 text-[#3b82f6] mb-3" />
              <h3 className="text-xl font-semibold mb-1">Career Boost</h3>
              <p className="text-gray-400 text-sm">Job-ready skills & projects.</p>
            </div>

            <div className="bg-[#131313] p-6 rounded-2xl border border-gray-800 hover:border-[#3b82f6] transition-all">
              <Users className="w-10 h-10 text-[#3b82f6] mb-3" />
              <h3 className="text-xl font-semibold mb-1">Trusted Community</h3>
              <p className="text-gray-400 text-sm">Learners worldwide.</p>
            </div>

            <div className="bg-[#131313] p-6 rounded-2xl border border-gray-800 hover:border-[#3b82f6] transition-all">
              <Star className="w-10 h-10 text-[#3b82f6] mb-3" />
              <h3 className="text-xl font-semibold mb-1">Premium Quality</h3>
              <p className="text-gray-400 text-sm">Best learning experience.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;