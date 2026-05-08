import { ImageOff } from "lucide-react";
import { A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { getImageUrl } from "@/lib/api";
export function TodoMedia({ images, title, className }) {
    if (!images.length) {
        return (<div className={`flex h-full min-h-48 items-center justify-center rounded-[6px] border border-white/10 bg-[linear-gradient(135deg,#1d1030,#15405a_48%,#481b4f)] ${className || ""}`}>
        <div className="grid place-items-center gap-3 text-white/55">
          <ImageOff className="h-10 w-10"/>
          <span className="text-sm">No photo</span>
        </div>
      </div>);
    }
    if (images.length === 1) {
        return (<img src={getImageUrl(images[0].imageName)} alt={title} className={`h-full w-full rounded-[6px] object-cover ${className || ""}`} loading="lazy"/>);
    }
    return (<Swiper modules={[Pagination, A11y]} pagination={{ clickable: true }} className={`h-full w-full rounded-[6px] ${className || ""}`}>
      {images.map((image) => (<SwiperSlide key={image.id}>
          <img src={getImageUrl(image.imageName)} alt={title} className="h-full w-full object-cover" loading="lazy"/>
        </SwiperSlide>))}
    </Swiper>);
}
