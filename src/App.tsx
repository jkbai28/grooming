import { useState } from 'react';
import Hero from './components/Hero';
import Packages from './components/Packages';
import EliteMembership from './components/EliteMembership';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import Testimonials from './components/Testimonials';
import DogBoarding from './components/DogBoarding';
import FAQs from './components/FAQs';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Toast from './components/Toast';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialBookingData, setInitialBookingData] = useState<{ name: string; phone: string } | undefined>();
  const [showToast, setShowToast] = useState(false);

  const handleOpenModal = (initialData?: { name: string; phone: string }) => {
    setInitialBookingData(initialData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setInitialBookingData(undefined);
  };

  const handleBookingSuccess = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Toast
        message="We've received your booking! Our team will contact you shortly."
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />

      <Hero onOpenModal={handleOpenModal} />
      <Packages onBookNow={() => handleOpenModal()} />
      <EliteMembership />
      <BeforeAfterSlider />
      <Testimonials />
      <DogBoarding />
      <FAQs />
      <Footer />

      <BookingModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        initialData={initialBookingData}
        onSuccess={handleBookingSuccess}
      />
    </div>
  );
}

export default App;
