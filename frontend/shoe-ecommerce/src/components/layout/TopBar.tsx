import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { siteConfig } from "../../config/siteConfig";

export default function TopBar() {
  return (
    <div className="top-bar py-2">
      <div className="container-fluid container-xl">
        <div className="row align-items-center">
          <div className="col-lg-4 d-none d-lg-flex">
            <div className="top-bar-item">
              <i className="bi bi-telephone-fill me-2" />
              <span>Liên hệ với chúng tôi: </span>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </div>
          </div>

          <div className="col-lg-4 col-md-12 text-center">
            <Swiper
              className="announcement-slider"
              modules={[Autoplay]}
              direction="vertical"
              loop
              speed={600}
              slidesPerView={1}
              autoplay={{ delay: 5000 }}
            >
              {siteConfig.announcements.map((text) => (
                <SwiperSlide key={text}>{text}</SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
