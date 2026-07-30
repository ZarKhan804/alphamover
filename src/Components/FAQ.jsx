import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData = [
  {
    id: 1,
    question: "What services does Alpha Packers provide?",
    answer:
      "We provide domestic moving, international relocation, office shifting, packing services, warehouse storage, vehicle transportation, air cargo, sea cargo and road freight services.",
  },
  {
    id: 2,
    question: "Do you provide packing materials?",
    answer:
      "Yes. We use high-quality cartons, bubble wrap, stretch film, foam sheets and protective materials to ensure maximum safety of your belongings.",
  },
  {
    id: 3,
    question: "How can I get a moving quotation?",
    answer:
      "Simply visit the Get Quote page or contact our team. We will provide a customized quotation based on your moving requirements.",
  },
  {
    id: 4,
    question: "Do you provide international shipping?",
    answer:
      "Yes. We offer complete international relocation and cargo services including documentation, customs assistance and worldwide delivery.",
  },
  {
    id: 5,
    question: "Are my belongings insured during transportation?",
    answer:
      "We handle every shipment with the highest level of care and also provide insurance options depending on the selected moving package.",
  },
  {
    id: 6,
    question: "Can I track my shipment?",
    answer:
      "Yes. Customers can track their shipment through our tracking service and receive regular delivery updates.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(null);

  const toggleFAQ = (id) => {
    setActive(active === id ? null : id);
  };

  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
            Frequently Asked Questions
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
            Got Questions? We Have Answers
          </h2>

          <p className="text-gray-600 mt-6 leading-8">
            Find answers to the most common questions about our packing,
            moving, relocation and logistics services.
          </p>

        </div>

        <div className="space-y-5">

          {faqData.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >

              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full flex justify-between items-center p-6 text-left"
              >

                <h3 className="text-xl font-semibold text-[#0B1F3A]">
                  {item.question}
                </h3>

                <span className="text-orange-500 text-lg">
                  {active === item.id ? <FaMinus /> : <FaPlus />}
                </span>

              </button>

              {active === item.id && (

                <div className="px-6 pb-6">

                  <p className="text-gray-600 leading-8">
                    {item.answer}
                  </p>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;