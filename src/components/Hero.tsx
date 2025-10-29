import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Scissors, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenModal: (initialData?: { name: string; phone: string }) => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  const [quickBooking, setQuickBooking] = useState({ name: '', phone: '' });

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenModal(quickBooking);
  };

  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-sniffy-yellow px-4 py-12 lg:py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-20 h-20 border-4 border-sniffy-purple rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-32 h-32 border-4 border-sniffy-purple rounded-full animate-pulse delay-300"></div>
        <Scissors className="absolute top-1/3 right-1/4 w-16 h-16 text-sniffy-purple animate-bounce" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <motion.img
            src="/sniffy-logo-master-Picsart-AiImageEnhancer.png"
            alt="Sniffy Pet Partners"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-48 md:w-64 mx-auto mb-6"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-6"
          >
            <div className="flex items-center gap-2 bg-sniffy-purple text-white px-4 py-2 rounded-full text-sm font-semibold">
              <MapPin size={16} />
              Pune
            </div>
            <div className="flex items-center gap-2 bg-white text-sniffy-purple px-4 py-2 rounded-full text-sm font-semibold">
              <Sparkles size={16} />
              Home Grooming
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-sniffy-purple mb-4 leading-tight text-center lg:text-left"
          >
            Give your pet the<br />
            <span className="text-sniffy-purple">perfect grooming</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-gray-800 mb-8 max-w-xl mx-auto lg:mx-0 text-center lg:text-left"
          >
            Gentle care, expert hands, stress-free experience! Top-quality home grooming — if you find better, your next one's on us.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => onOpenModal()}
              className="bg-sniffy-purple text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Book Now
            </button>
            <a
              href="tel:8971313003"
              className="bg-white text-sniffy-purple border-2 border-sniffy-purple px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              8971313003
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-sniffy-purple mb-6 text-center">Quick Booking</h2>
            <form onSubmit={handleQuickBook} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={quickBooking.name}
                onChange={(e) => setQuickBooking({ ...quickBooking, name: e.target.value })}
                className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-sniffy-purple focus:border-sniffy-purple outline-none transition-all"
              />
              <input
                type="tel"
                placeholder="Mobile Number (10 digits)"
                required
                pattern="[0-9]{10}"
                value={quickBooking.phone}
                onChange={(e) => setQuickBooking({ ...quickBooking, phone: e.target.value })}
                className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-sniffy-purple focus:border-sniffy-purple outline-none transition-all"
              />
              <button
                type="submit"
                className="w-full bg-sniffy-purple text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </button>
              <p className="text-xs text-gray-500 text-center">We'll call you to confirm your appointment</p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
