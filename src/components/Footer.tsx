import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sniffy-purple text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <img
            src="/sniffy-logo-master-Picsart-AiImageEnhancer.png"
            alt="Sniffy Pet Partners"
            className="w-40 mx-auto mb-4 brightness-0 invert"
          />
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-base">
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <a href="tel:8971313003" className="hover:text-sniffy-yellow transition-colors">
                8971313003
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>info@sniffypet.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Pune, Maharashtra</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-[30px] p-6 md:p-8 mb-8"
        >
          <h3 className="text-2xl font-bold mb-4 text-sniffy-yellow">Terms & Conditions</h3>
          <ol className="space-y-2 text-base text-white/90 list-decimal list-inside">
            <li>Services available only in Pune.</li>
            <li>Appointments subject to groomer availability.</li>
            <li>Prices include all taxes.</li>
            <li>Payment after service completion.</li>
            <li>Cancellation allowed up to 12 hours prior.</li>
          </ol>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/70 text-sm"
        >
          <p>© 2025 Sniffy Pet Partners. All Rights Reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
