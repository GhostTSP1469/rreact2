import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'

export default function SwiperRow({ id, items, renderItem, slides = 4 }) {
  return (
    <div className="swiper-box">
      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: `.swiper-prev-${id}`,
          nextEl: `.swiper-next-${id}`,
        }}
        spaceBetween={28}
        slidesPerView={1}
        breakpoints={{
          700: { slidesPerView: 2 },
          1050: { slidesPerView: slides },
        }}
      >
        {items.map((item, index) => (
          <SwiperSlide key={`${id}-${index}`}>{renderItem(item, index)}</SwiperSlide>
        ))}
      </Swiper>
      <div className="swiper-arrows">
        <button className={`swiper-prev-${id}`} type="button" aria-label="Previous">
          <ChevronLeft size={24} />
        </button>
        <button className={`swiper-next-${id}`} type="button" aria-label="Next">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  )
}
