import LottieHero from '../components/LottieHero';
import PhotoCarousel from '../components/PhotoCarousel';
import Flipbook from '../components/Flipbook';

export default function Home() {
  return (
    <div className="w-full bg-[#02040b] min-h-screen text-white relative">
      {/* Sticky Header via clipped Lottie */}
      <div className="fixed top-0 left-0 w-full h-[100px] z-50 overflow-hidden pointer-events-none bg-[#02040b]">
        <div className="w-full h-screen absolute top-0 left-0">
          <LottieHero />
        </div>
      </div>

      <main className="w-full relative z-10">
        <div className="w-full h-screen">
          <LottieHero />
        </div>
        <div className="bg-[#02040b] relative z-20 pt-10 pb-32">
          <PhotoCarousel />
          <Flipbook />
        </div>
      </main>

      {/* Sticky Footer via clipped Lottie */}
      <div className="fixed bottom-0 left-0 w-full h-[80px] z-50 overflow-hidden pointer-events-none bg-[#02040b]">
        <div className="w-full h-screen absolute bottom-0 left-0">
          <LottieHero />
        </div>
      </div>
    </div>
  );
}
