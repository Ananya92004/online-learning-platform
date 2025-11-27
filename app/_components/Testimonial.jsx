import React from "react";
import Image from "next/image";
import '@fortawesome/fontawesome-free/css/all.min.css';

function Testimonial() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Success Stories from Our Community
          </h2>
          <p className="text-lg text-slate-600">
            See how learners are transforming their careers
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl border border-blue-200">
            <div className="flex gap-1 mb-4">
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
            </div>

            <p className="text-slate-700 font-medium mb-6">
              "I've tried multiple learning platforms, but this AI-powered LMS is on another level. It analyzed my skill gaps and instantly generated a personalized course roadmap. Within weeks, my productivity at work doubled. Absolute game-changer!"
            </p>

            <div className="flex items-center gap-4">
              <Image
                src="https://www.svgrepo.com/show/508699/landscape-placeholder.svg"
                alt="Rajesh"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-slate-900">Rajesh Kumar</p>
                <p className="text-slate-600 text-sm">Student @ GBU</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl border border-purple-200">
            <div className="flex gap-1 mb-4">
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
            </div>

            <p className="text-slate-700 font-medium mb-6">
              "I used the AI course generator to upskill in Machine Learning. The platform adapts to your speed and difficulties in real time. I felt like I had a private mentor guiding me through each concept. Highly recommended!"
            </p>

            <div className="flex items-center gap-4">
              <Image
                src="https://www.svgrepo.com/show/508699/landscape-placeholder.svg"
                alt="Emma"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-slate-900">Mayank Singh</p>
                <p className="text-slate-600 text-sm">AI Developer @ Startup</p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-xl border border-indigo-200">
            <div className="flex gap-1 mb-4">
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
            </div>

            <p className="text-slate-700 font-medium mb-6">
              "The Learners literally builds custom courses for you. I told it I wanted to learn full-stack development, and it created modules, quizzes, and practice tasks instantly. No more wasting hours finding the right resources—everything is perfectly tailored"
            </p>

            <div className="flex items-center gap-4">
              <Image
                src="https://www.svgrepo.com/show/508699/landscape-placeholder.svg"
                alt="James"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-slate-900">Happy Singh</p>
                <p className="text-slate-600 text-sm">
                  Btech Student @ NIU
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Testimonial;
