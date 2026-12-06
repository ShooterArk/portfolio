'use client';
import React, { useSyncExternalStore } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";

const logos = [
  { src: '/assets/imgs/svgs/rsvlts-logo.svg', alt: 'rsvlts', size: 'icon-img-130' },
  { src: '/assets/imgs/svgs/narchie.svg', alt: 'narchie', size: 'icon-img-130' },
  { src: '/assets/imgs/svgs/hit.svg', alt: 'hit', size: 'icon-img-85' },
  { src: '/assets/imgs/svgs/datacakes-ai.svg', alt: 'datacakes', size: 'icon-img-144' },
  { src: '/assets/imgs/svgs/kleta.svg', alt: 'kleta', size: 'icon-img-85' },
  { src: '/assets/imgs/svgs/contrax.svg', alt: 'contrax', size: 'icon-img-130' },
  { src: '/assets/imgs/svgs/go-farm-yourself.svg', alt: 'go-farm-yourself', size: 'icon-img-130' },
  { src: '/assets/imgs/svgs/squadra.svg', alt: 'squadra', size: 'icon-img-130' },
  { src: '/assets/imgs/svgs/welltime.svg', alt: 'welltime', size: 'icon-img-130' },
];

const Logo = ({ src, alt, size }: (typeof logos)[number]) => (
  <div className="item">
    <div className={`img ${size}`}>
      <img loading="lazy" src={src} alt={alt} />
    </div>
  </div>
);

const noopSubscribe = () => () => {};

function Clients() {
  // Swiper's Autoplay module reads the current time when the carousel is
  // created, which cacheComponents treats as dynamic during prerender and
  // fails the build. So prerender the logos as plain markup and only start
  // the carousel once we're in the browser.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true, // in the browser
    () => false // during prerender and hydration
  );

  const swiperOptions: SwiperOptions = {
    speed: 1000,
    loop: true,
    slidesPerView: 6,
    spaceBetween: 40,
    centeredSlides: true,
    breakpoints: {
      // when window width is >= 400px
      400: {
        loop: true,
        slidesPerView: 2,
        spaceBetween: 80,
        centeredSlides: false,
      },
      // when window width is >= 640px
      640: {
        loop: true,
        slidesPerView: 2,
        spaceBetween: 20,
        centeredSlides: false,
      },
      // when window width is >= 768px
      600: {
        loop: true,
        slidesPerView: 4,
        spaceBetween: 30,
        centeredSlides: false,
      },
      // when window width is >= 1200px
      1000: {
        loop: true,
        slidesPerView: 6,
        spaceBetween: 40,
        centeredSlides: false,
      },
    },
  };
  return (
    <section className="clients-carso in-circle section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-10">
            <div className="sec-head text-center mb-80">
              <h3>
                I am proud to work with <br /> a{' '}
                <span className="opacity-7">diverse range of companies.</span>
              </h3>
            </div>
          </div>
        </div>
        <div className="swiper5" data-carousel="swiper">
          {mounted ? (
            <Swiper
              {...swiperOptions}
              id="content-carousel-container-unq-clients"
              className="swiper-container"
              data-swiper="container"
              loop={true}
              autoplay={{
                delay: 500,
                disableOnInteraction: false,
              }}
              modules={[Autoplay]}
            >
              {logos.map((logo) => (
                <SwiperSlide key={logo.alt}>
                  <Logo {...logo} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="swiper-container d-flex justify-content-center flex-wrap">
              {logos.slice(0, 6).map((logo) => (
                <Logo key={logo.alt} {...logo} />
              ))}
            </div>
          )}
        </div>
        {/* <div className="sec-bottom mt-100">
          <div className="main-bg d-flex align-items-center">
            <h6 className="fz-14 fw-400">
              More than <span className="fw-400"> 20+ companies&nbsp;</span>
              trusted us worldwide
            </h6>
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default Clients;
