import { useState } from 'react';
import { motion } from 'framer-motion';
import dogImage from '../assets/DOG - Pune - Final.jpg';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging && e.type !== 'touchmove' && e.type !== 'mousemove') return;

    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    let x: number;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
    } else {
      x = e.clientX - rect.left;
    }

    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-sniffy-yellow/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-sniffy-purple">Before & After</span>{' '}
            <span className="text-sniffy-yellow">Transformation</span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">Slide to see the amazing difference</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="relative w-full aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl select-none cursor-ew-resize"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleMove}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🐶</div>
                  <div className="bg-white/90 px-6 py-3 rounded-full">
                    <span className="text-2xl font-bold text-sniffy-purple">BEFORE</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="absolute inset-0 bg-gradient-to-br from-sniffy-yellow to-sniffy-purple/30"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">✨</div>
                  <div className="bg-white/90 px-6 py-3 rounded-full">
                    <span className="text-2xl font-bold text-sniffy-purple">AFTER</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
                <div className="flex gap-1">
                  <div className="w-1 h-6 bg-sniffy-purple rounded-full"></div>
                  <div className="w-1 h-6 bg-sniffy-yellow rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full text-sm font-bold text-sniffy-purple shadow-lg">
              Drag the slider →
            </div>
          </div>

          <p className="text-center text-gray-500 mt-8 italic text-lg">
            Real before/after photos with your pet grooming images coming soon!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
