import { motion } from 'framer-motion';
import { Crown, Check } from 'lucide-react';

export default function EliteMembership() {
  const benefits = [
    '10% OFF on Every Service',
    '2 Complimentary Coat Conditioning Oil Massages (worth ₹600)',
    'Priority Booking (24-Hour Access)',
    'Birthday Surprise Gift for Your Pet',
    '2 Complimentary Pet Consultancy Sessions (worth ₹498)',
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-sniffy-yellow via-orange-100 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border-4 border-sniffy-purple"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Crown size={40} className="text-sniffy-yellow" />
            <h2 className="text-3xl md:text-4xl font-bold text-sniffy-purple text-center">
              Sniffy Elite Membership
            </h2>
          </div>

          <div className="text-center mb-8">
            <div className="flex items-baseline justify-center gap-3 mb-2">
              <span className="text-4xl md:text-5xl font-bold text-sniffy-yellow">₹449</span>
              <span className="text-xl text-gray-400 line-through">₹999</span>
              <span className="text-gray-600">/ 6 months</span>
            </div>
            <p className="text-gray-600">Save over 50% on premium benefits</p>
          </div>

          <div className="bg-gradient-to-r from-sniffy-purple/5 to-sniffy-yellow/5 rounded-2xl p-6 mb-8">
            <h3 className="text-xl font-bold text-sniffy-purple mb-4">Exclusive Benefits:</h3>
            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <Check size={24} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <button className="w-full bg-sniffy-purple text-white py-5 rounded-full font-bold text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            Join Elite Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
