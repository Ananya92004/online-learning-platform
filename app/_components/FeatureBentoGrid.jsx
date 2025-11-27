import React from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css';


function FeatureBentoGrid() {
  return (
     <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-slate-900 mb-4"> Why Choose Learners?</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Experience the future of education with cutting-edge features designed for your success
                </p>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                
                <div className="card-hover bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-blue-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-6">
                        <i className="fas fa-robot text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">AI-Powered Tutoring</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Get instant, personalized feedback and explanations from our advanced AI tutors available 24/7.
                    </p>
                </div>

                
                <div className="card-hover bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-indigo-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center mb-6">
                        <i className="fas fa-chart-line text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Progress Tracking</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Real-time analytics show your learning progress and recommend next steps based on your pace.
                    </p>
                </div>

                
                <div className="card-hover bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-purple-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
                        <i className="fas fa-code text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Real-World Projects</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Build portfolio projects that industry experts use, with hands-on coding challenges daily.
                    </p>
                </div>

                
                <div className="card-hover bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-emerald-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center mb-6">
                        <i className="fas fa-users text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Community Learning</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Connect with peers, share ideas, and collaborate on projects in our vibrant global community.
                    </p>
                </div>

                
                <div className="card-hover bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-amber-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center mb-6">
                        <i className="fas fa-certificate text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Industry Certifications</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Earn recognized credentials that boost your resume and open doors to top tech companies.
                    </p>
                </div>

                
                <div className="card-hover bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-rose-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-rose-600 rounded-lg flex items-center justify-center mb-6">
                        <i className="fas fa-video text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Live Expert Sessions</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Attend weekly live masterclasses with industry professionals and ask questions in real-time.
                    </p>
                </div>
            </div>
        </div>
    </section>
  )
}

export default FeatureBentoGrid