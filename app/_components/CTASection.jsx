import React from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css';

function CTASection() {
  return (
    <section className="gradient-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Career?</h2>
            <p className="text-xl text-blue-100 mb-8">
                Join 100,000+ learners who are mastering their skills today. Start free, no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:shadow-xl transition transform hover:scale-105">
                    Start Learning Now <i className="fas fa-arrow-right ml-2"></i>
                </button>
                <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition">
                    Schedule a Demo
                </button>
            </div>
        </div>
    </section>
  )
}

export default CTASection