// FAQSection.jsx
"use client";
import { useState } from "react";
import FAQItem from "@/app/components/home/FaqItem";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We specialize in planning & design, fixtures & features, and construction & finishing touches for bathroom remodeling.",
  },
  {
    question: "How do you ensure quality workmanship?",
    answer:
      "Our team consists of seasoned professionals who pay meticulous attention to detail—ensuring every tile is laid perfectly and every fixture is installed flawlessly.",
  },
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes, we offer transparent, no‑obligation estimates so you know exactly what to expect before we begin.",
  },
  {
    question: "What is your warranty policy?",
    answer:
      "We offer comprehensive warranties covering both labor and materials used in your bathroom remodel.",
  },
  {
    question: "Can you work within my budget?",
    answer:
      "Absolutely—we customize solutions to accommodate a variety of budgets while maintaining high quality.",
  },
  {
    question: "How long does a bathroom remodel typically take?",
    answer:
      "It depends on the project's scope, but we aim to complete most remodels—including one‑day refresh options—within a few weeks to a month.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="my-[6vw] md:my-[4vw]">
      <div className="text-center text-gray-700">
        <h2 className="w-10/12 md:w-5/12 mx-auto text-2xl md:text-3xl font-bold mb-2">
          Frequently Asked Questions About Bathroom Refurbishing
        </h2>
        <p className="w-11/12 md:w-6/12 mx-auto text-gray-800/80 mb-4 md:mb-6">
          Welcome to our FAQ page! Here you&apos;ll find quick answers to common
          questions to help you plan your bathroom remodel with confidence.
        </p>
      </div>
      <section
        className="relative min-h-[110vh] md:min-h-[70vh] bg-cover bg-center bg-no-repeat flex items-center justify-center py-12"
        style={{ backgroundImage: "url('/faq-bg.png')" }}
      >
        <div className="absolute inset-0 bg-[#0C111D] bg-opacity-60"></div>
        <div className="relative md:w-7/12 z-10 mx-auto px-6">
          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
