"use client";
import React, { useState } from "react";

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faq = [
    {
      q: "Is the generated content accurate and reliable?",
      a: "Yes. The system uses verified academic datasets, industry-standard knowledge, and up-to-date references with AI consistency checks to ensure correctness and quality."
    },
    {
      q: "Is the platform suitable for beginners?",
      a: "Absolutely. The AI simplifies complex topics and gives beginner-friendly explanations, examples, and step-by-step breakdowns."
    },
    {
      q: "Can teachers and institutions use this LMS?",
      a: "Yes! Teachers can generate courses instantly, add videos/PDFs, track progress, conduct exams, and manage classes. Great for colleges, coaching centers, and academies."
    },
    {
      q: "How much time should I dedicate per week?",
      a: "Most learners spend 5–10 hours weekly, but the platform is flexible. Learn at your own pace—whether you have 2 hours or 20."
    }
  ];

  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Find answers to common questions
          </p>
        </div>

        <div className="space-y-4">
          {faq.map((item, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="flex items-center justify-between w-full p-6 font-medium text-slate-900 bg-white hover:bg-slate-50"
              >
                <span>{item.q}</span>
                <svg
                  className={`w-6 h-6 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </button>

              {openIndex === index && (
                <div className="p-6 border-t border-slate-200 bg-slate-50">
                  <p className="text-slate-600">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
