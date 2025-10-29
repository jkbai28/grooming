import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PawPrint } from 'lucide-react';

interface PackagesProps {
  onBookNow: () => void;
}

export default function Packages({ onBookNow }: PackagesProps) {
  const [selectedPet, setSelectedPet] = useState<'dog' | 'cat'>('dog');
  const dogPackages = [
    {
      title: 'SPA BATH',
      price: '₹799',
      originalPrice: '₹999',
      items: [
        'Bath With Shampoo & Conditioner',
        'Blow Dry',
        'Combing/ Brushing',
        'Nail Clipping',
        'Eye & Ear Cleaning',
        'Paw Massage',
        'Mouth Spray',
        'Spritz of Perfume',
      ],
    },
    {
      title: 'HAIR CUT',
      price: '₹999',
      originalPrice: '₹1199',
      items: [
        'Full Body Trimming/ Full Body Haircut',
        'Combing/ Brushing',
        'Nail Clipping',
        'Eye & Ear Cleaning',
        'Mouth Spray',
        'Spritz of Perfume',
      ],
    },
    {
      title: 'SPA BATH + HAIR CUT',
      price: '₹1299',
      originalPrice: '₹1499',
      featured: true,
      items: [
        'Bath With Shampoo & Conditioner',
        'Full Body Trimming/ Full Body Haircut',
        'Blow Dry',
        'Combing/ Brushing',
        'Nail Clipping',
        'Eye & Ear Cleaning',
        'Sanitary Trim',
        'Under Paw Trim',
        'Paw Massage',
        'Mouth Spray',
        'Spritz of Perfume',
      ],
    },
  ];

  const catPackages = [
    {
      title: 'SPA BATH',
      price: '₹799',
      originalPrice: '₹999',
      items: [
        'Bath With Shampoo & Conditioner',
        'Blow Dry',
        'Combing/ Brushing',
        'Nail Clipping',
        'Eye & Ear Cleaning',
        'Paw Massage',
        'Mouth Spray',
        'Spritz of Perfume',
      ],
    },
    {
      title: 'HAIR CUT',
      price: '₹999',
      originalPrice: '₹1199',
      items: [
        'Full Body Trimming/ Full Body Haircut',
        'Combing/ Brushing',
        'Nail Clipping',
        'Eye & Ear Cleaning',
        'Mouth Spray',
        'Spritz of Perfume',
      ],
    },
    {
      title: 'SPA BATH + HAIR CUT',
      price: '₹1299',
      originalPrice: '₹1499',
      featured: true,
      items: [
        'Bath With Shampoo & Conditioner',
        'Full Body Trimming/ Full Body Haircut',
        'Blow Dry',
        'Combing/ Brushing',
        'Nail Clipping',
        'Eye & Ear Cleaning',
        'Sanitary Trim',
        'Under Paw Trim',
        'Mouth Spray',
        'Spritz of Perfume',
      ],
    },
  ];

  const dogAddOns = [
    'Tick and Flea Care - Spot-on cost (as per size) + 149',
    'Medicated Bath (Fungal/Bacterial Skin Infection) - 299',
    'Destressing Massage (with Coconut/Neem Oil) - 299',
    'Hygiene Hair Cut(Face & Sanitary) : 299',
    'Deworming - 299',
  ];

  const catAddOns = [
    'Tick and Flea Care - Spot-on cost (as per size) + 149',
    'Medicated Bath (Fungal/Bacterial Skin Infection) - 299',
    'Hygiene Hair Cut(Face & Sanitary) : 299',
    'Deworming - 299',
  ];

  const PackageCard = ({ pkg, index, petType }: { pkg: any; index: number; petType: 'dog' | 'cat' }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="relative"
    >
      <div className="bg-[#f5e6c8] rounded-[40px] p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 h-full">
        <div className="bg-sniffy-purple text-white text-center py-3 px-6 rounded-[30px] mb-6 font-bold text-lg md:text-xl">
          {pkg.title}
        </div>

        <ul className="space-y-3 mb-20">
          {pkg.items.map((item: string, i: number) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + i * 0.05 }}
              className="flex items-start gap-3"
            >
              <PawPrint size={18} className="text-sniffy-purple flex-shrink-0 mt-1" fill="currentColor" />
              <span className="text-gray-800 font-medium text-sm md:text-base">{item}</span>
            </motion.li>
          ))}
        </ul>

        <div className="absolute -bottom-6 -right-4 w-32 h-32 md:w-36 md:h-36 bg-sniffy-purple rounded-full flex flex-col items-center justify-center shadow-xl">
          <span className="text-orange-400 line-through text-sm md:text-base">{pkg.originalPrice}</span>
          <span className="text-white font-bold text-2xl md:text-3xl">{pkg.price}</span>
        </div>
      </div>
    </motion.div>
  );

  const currentPackages = selectedPet === 'dog' ? dogPackages : catPackages;
  const currentAddOns = selectedPet === 'dog' ? dogAddOns : catAddOns;

  return (
    <section className="py-16 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-sniffy-purple">Our Grooming</span>{' '}
            <span className="text-sniffy-yellow">Packages</span>
          </h2>

          <div className="inline-flex bg-gray-100 rounded-full p-2 shadow-lg">
            <button
              onClick={() => setSelectedPet('dog')}
              className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
                selectedPet === 'dog'
                  ? 'bg-sniffy-purple text-white shadow-lg'
                  : 'text-gray-600 hover:text-sniffy-purple'
              }`}
            >
              🐶 Dog
            </button>
            <button
              onClick={() => setSelectedPet('cat')}
              className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
                selectedPet === 'cat'
                  ? 'bg-sniffy-purple text-white shadow-lg'
                  : 'text-gray-600 hover:text-sniffy-purple'
              }`}
            >
              🐱 Cat
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPet}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12 text-center"
            >
              <div className="inline-block bg-sniffy-purple text-white px-8 py-3 rounded-full mb-4">
                <h3 className="text-2xl md:text-3xl font-bold">
                  Groom your <span className="text-sniffy-yellow">{selectedPet === 'dog' ? 'DOG' : 'CAT'}</span>
                </h3>
              </div>
              <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
                Give your pet the perfect grooming - gentle care, expert hands, stress-free experience!
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8 lg:gap-6 mb-20">
              {currentPackages.map((pkg, index) => (
                <PackageCard key={index} pkg={pkg} index={index} petType={selectedPet} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-sniffy-purple text-white rounded-[40px] p-8 md:p-10"
            >
              <h4 className="text-2xl md:text-3xl font-bold mb-6 pb-3 border-b-4 border-sniffy-yellow inline-block">
                Special Add Ons
              </h4>
              <ul className="space-y-3">
                {currentAddOns.map((addon, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-base md:text-lg font-medium"
                  >
                    {addon}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button
            onClick={onBookNow}
            className="bg-sniffy-yellow text-sniffy-purple px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110"
          >
            Book Your Grooming Session
          </button>
        </motion.div>
      </div>
    </section>
  );
}
