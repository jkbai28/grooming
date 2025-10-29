import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Why choose home pet grooming?',
      answer: "It's stress-free, convenient, and done in your pet's comfort zone. No more anxiety from car rides or unfamiliar environments!",
    },
    {
      question: 'Why Sniffy?',
      answer: 'Trained professionals, hygienic setup, and unmatched pricing. We bring salon-quality grooming to your doorstep with care and expertise.',
    },
    {
      question: 'Is home grooming safe?',
      answer: 'Yes! All tools are sanitized and groomers trained for all breeds. We follow strict hygiene protocols for your pet\'s safety.',
    },
    {
      question: 'What if my dog or cat is anxious?',
      answer: 'Our groomers use calming techniques and gentle handling. We take breaks when needed and prioritize your pet\'s comfort throughout the session.',
    },
    {
      question: 'What if I need to reschedule?',
      answer: 'You can reschedule or cancel up to 12 hours before service. Simply contact us and we\'ll find a convenient time for you.',
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-sniffy-purple/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-sniffy-purple">Frequently Asked</span>{' '}
            <span className="text-sniffy-yellow">Questions</span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">Everything you need to know</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[25px] shadow-lg overflow-hidden border-2 border-sniffy-yellow/20"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-sniffy-purple text-lg pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={24} className="text-sniffy-yellow flex-shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
