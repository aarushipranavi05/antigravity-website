import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css';
import { cn } from '@/lib/utils';

export default function PhotoCarousel() {
  const images = [
    { src: '', alt: 'Photo 1' },
    { src: '', alt: 'Photo 2' },
    { src: '', alt: 'Photo 3' },
    { src: '', alt: 'Photo 4' },
    { src: '', alt: 'Photo 5' },
    { src: '', alt: 'Photo 6' },
  ];

  return (
    <motion.section
      id="carousel"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#02040b] py-[80px]"
    >
      <h2 className="text-white text-[11px] tracking-[0.3em] uppercase text-center mb-8">
        OUR COLLECTION
      </h2>
      <div className="flex w-full items-center justify-center overflow-hidden">
        <Carousel_001 images={images} showPagination={true} showNavigation={true} loop={true} autoplay={false} />
      </div>
    </motion.section>
  );
}

const Carousel_001 = ({
  images,
  className,
  showPagination = true,
  showNavigation = true,
  loop = true,
  autoplay = false,
  spaceBetween = 40,
}: {
  images: { src: string; alt: string }[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
}) => {
  const css = `
  .Carousal_001 {
    padding-bottom: 50px !important;
  }
  .swiper-pagination-bullet {
    background: rgba(255, 255, 255, 0.5) !important;
  }
  .swiper-pagination-bullet-active {
    background: #ffffff !important;
  }
  `;
  return (
    <div className={cn("w-full max-w-6xl relative px-12", className)}>
      <style>{css}</style>
      <Swiper
        spaceBetween={spaceBetween}
        autoplay={
          autoplay
            ? {
                delay: 1500,
                disableOnInteraction: false,
              }
            : false
        }
        effect="coverflow"
        grabCursor={false}
        centeredSlides={true}
        loop={loop}
        slidesPerView={2.43}
        coverflowEffect={{
          rotate: 0,
          slideShadows: false,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
        }}
        pagination={
          showPagination
            ? {
                clickable: true,
              }
            : false
        }
        navigation={
          showNavigation
            ? {
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
              }
            : false
        }
        className="Carousal_001"
        modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
      >
        {images.map((image, index) => (
          <SwiperSlide key={index} className="!h-[400px] w-full">
            <div className="w-full h-full bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center rounded-lg shadow-[0_4px_112px_rgba(0,0,0,0.6)]">
              {/* <img src={image.src} alt={image.alt} className="w-full h-full object-cover" /> */}
              <span className="text-white text-[14px] tracking-widest uppercase">{image.alt}</span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      {showNavigation && (
        <>
          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] transition-colors hover:bg-[rgba(255,255,255,0.16)] group">
            <ChevronLeftIcon className="h-5 w-5 text-white" />
          </button>
          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] transition-colors hover:bg-[rgba(255,255,255,0.16)] group">
            <ChevronRightIcon className="h-5 w-5 text-white" />
          </button>
        </>
      )}
    </div>
  );
};
