import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      petName: 'Bruno',
      ownerName: 'Priya Sharma',
      review: 'Amazing service! The groomer was so patient with Bruno. He came home looking and smelling wonderful. Highly recommend Sniffy!',
      rating: 5,
    },
    {
      petName: 'Whiskers',
      ownerName: 'Rahul Desai',
      review: 'My cat was so relaxed during the grooming. The team really knows how to handle anxious pets. Great value for money!',
      rating: 5,
    },
    {
      petName: 'Max',
      ownerName: 'Sneha Patil',
      review: 'Professional, punctual, and caring. Max looks like a completely different dog! The spa bath package is absolutely worth it.',
      rating: 5,
    },
    {
      petName: 'Coco',
      ownerName: 'Amit Kulkarni',
      review: 'Home grooming is so convenient! No more stressful car rides to the salon. Coco is happy and so are we. Thank you Sniffy!',
      rating: 5,
    },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-sniffy-purple">What Pet Parents</span>{' '}
            <span className="text-sniffy-yellow">Say</span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">Loved by pets and their families across Pune</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-sniffy-yellow/10 to-sniffy-purple/10 rounded-[30px] shadow-xl p-8 relative hover:shadow-2xl transition-all duration-300"
            >
              <Quote size={40} className="text-sniffy-yellow/20 absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-sniffy-yellow text-sniffy-yellow" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.review}</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sniffy-purple to-sniffy-yellow flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.petName[0]}
                </div>
                <div>
                  <div className="font-bold text-sniffy-purple">{testimonial.petName}</div>
                  <div className="text-sm text-gray-500">Owner: {testimonial.ownerName}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
