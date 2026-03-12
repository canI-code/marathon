import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface CarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  slidesPerView?: number | 'auto';
  spaceBetween?: number;
  autoplay?: boolean;
  loop?: boolean;
  className?: string;
  breakpoints?: Record<number, { slidesPerView: number; spaceBetween?: number }>;
}

export function Carousel<T>({
  items,
  renderItem,
  slidesPerView = 1,
  spaceBetween = 24,
  autoplay = false,
  loop = false,
  className = '',
  breakpoints,
}: CarouselProps<T>) {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, A11y]}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      navigation
      pagination={{ clickable: true }}
      loop={loop}
      autoplay={autoplay ? { delay: 4000, disableOnInteraction: false } : false}
      breakpoints={breakpoints}
      className={className}
      style={{ paddingBottom: '2.5rem' }}
      a11y={{ prevSlideMessage: 'Previous slide', nextSlideMessage: 'Next slide' }}
    >
      {items.map((item, i) => (
        <SwiperSlide key={i}>{renderItem(item, i)}</SwiperSlide>
      ))}
    </Swiper>
  );
}

export default Carousel;
