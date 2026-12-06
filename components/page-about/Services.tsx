import React from 'react';

function Services() {
  return (
    <section className="services-inline2 section-padding sub-bg bord-bottom-grd bord-top-grd">
      <div className="container ontop">
        <div className="sec-head mb-80">
          <div className="d-flex align-items-center">
            <div>
              {/* <span className="sub-title main-color mb-5">Our Specialize</span> */}
              <h3 className="fw-600 fz-50 text-u d-rotate wow">
                <span className="rotate-text">
                  Featured <span className="fw-200">Services.</span>
                </span>
              </h3>
            </div>
            {/* <div className="ml-auto vi-more">
              <a
                href="/page-services"
                className="butn butn-sm butn-bord radius-30"
              >
                <span>View All</span>
              </a>
              <span className="icon ti-arrow-top-right"></span>
            </div> */}
          </div>
        </div>
        <div className="item">
          <div className="row md-marg align-items-center">
            <div className="col-lg-4">
              <div>
                <span className="num">01</span>
                <div>
                  {/* <span className="sub-title main-color mb-10">Web Design</span> */}
                  <h2>
                    Fullstack<span className="fw-200">Development</span>
                  </h2>
                  <div className="tag-container">
                    <span className="tag main-color">MERN Stack</span>
                    <span className="tag main-color">Node.js</span>
                    <span className="tag main-color">Supabase</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="text md-mb80">
                <p>
                  I build complete web applications end to end, from intuitive front-ends to scalable Node.js back-ends and APIs, all in one hand.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="img fit-img">
                <img loading="lazy" src="/assets/imgs/serv-img/1.jpg" alt="" />
                {/* <a href="/page-services-details">
                  <span className="ti-arrow-top-right"></span>
                </a> */}
              </div>
            </div>
          </div>
        </div>
        <div className="item">
          <div className="row md-marg align-items-center">
            <div className="col-lg-4">
              <div>
                <span className="num">02</span>
                <div>
                  <h2>
                    Mobile App <span className="fw-200">Development</span>
                  </h2>
                  <div className="tag-container">
                    <span className="tag main-color">React Native</span>
                    <span className="tag main-color">Cross-Platform Apps</span>
                    <span className="tag main-color">Mobile UI/UX</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="text md-mb80">
                <p>
                  I develop smooth, intuitive mobile apps for iOS and Android that users love to come back to.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="img fit-img">
                <img loading="lazy" src="/assets/imgs/serv-img/2.jpg" alt="" />
                {/* <a href="/page-services-details">
                  <span className="ti-arrow-top-right"></span>
                </a> */}
              </div>
            </div>
          </div>
        </div>
        <div className="item pb-0">
          <div className="row md-marg align-items-center">
            <div className="col-lg-4">
              <div>
                <span className="num">03</span>
                <div>
                  {/* <span className="sub-title main-color mb-10">Web Design</span> */}
                  <h2>
                    AI / <span className="fw-200">Developer</span>
                  </h2>
                  <div className="tag-container">
                    <span className="tag main-color">RAG</span>
                    <span className="tag main-color">LLM</span>
                    <span className="tag main-color">Agents</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="text md-mb80">
                <p>
                  From RAG pipelines to AI agents, I design and integrate intelligent automation that saves time and scales with your business.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="img fit-img">
                <img loading="lazy" src="/assets/imgs/serv-img/3.png" alt="" />
                {/* <a href="/page-services-details">
                  <span className="ti-arrow-top-right"></span>
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
