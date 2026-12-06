'use client';
// Client component only for the Calendly popup; the markup itself renders on
// the server and is visible on first paint (no intro animation).
import React, { useContext, useEffect, useState } from 'react';
import CalendlyPopup from './Calendly';
import { RootRefContext } from '../common/RootRefContext';

// The hero background is the page's LCP element. As a CSS background the
// browser only discovers it after all stylesheets load, so preload it.
// A <link> element (React hoists it into <head>) is used rather than
// ReactDOM.preload(), which did not reach the prerendered HTML here.
const HERO_IMAGE = '/assets/imgs/hero-image.webp';

function Header() {
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);
  const rootRef = useContext(RootRefContext);

  useEffect(() => {
    setRootElement(rootRef.current);
  }, []);

  return (
    <>
    <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
    <div
      ref={rootRef}
      className="header header-personal valign bg-img"
      style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
      data-overlay-dark="2"
    >
      <div className="container ontop">
        <div className="row">
          <div className="col-lg-7">
            <div className="caption">
              <p className="mb-15">
                <span>👋</span>{' '}Hi! I'm Syed Yawar Shah.
              </p>
              <h2 className="fw-700 mb-10">
                {/* I&apos;m Syed <span className="main-color">Yawar Shah</span> */}
                Build smarter. Ship in weeks. Grow without rebuilding.
              </h2>
              {/* <h3>A passionate Fullstack developer</h3> */}
              <div className="row">
                <div className="col-lg-9">
                  <div className="text mt-30">
                    <p>
                      I develop fast, scalable products that turn ideas into real business outcomes. You bring the vision, and I'll build it, ship it and help it scale.
                    </p>
                  </div>
                  <div className="d-flex align-items-center mt-60">
                    <CalendlyPopup text="Book a call" className="butn butn-md butn-bord radius-30" rootElement={rootElement} />
                    <div className="icon-img-60 ml-20">
                      <img
                        src="/assets/imgs/icon-img/arrow-down-big.png"
                        alt=""
                        width={170}
                        height={157}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="info d-flex align-items-center justify-content-end mt-100">
          {/* <div className="item">
            <h6 className="sub-title mb-10">Email :</h6>
            <span className="p-color">yawarshah.dev@gmail.com</span>
          </div>
          <div className="item">
            <h6 className="sub-title mb-10">Phone :</h6>
            <span className="p-color">+2 456 (343) 24 45</span>
          </div>
          <div className="item">
            <h6 className="sub-title mb-10">Address :</h6>
            <span className="p-color">5919 Trussville Pkwy, Birmingham</span>
          </div> */}
        </div>
      </div>
    </div>
    </>
  );
}

export default Header;
