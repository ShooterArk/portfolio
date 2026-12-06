import React from "react";

function About() {
  return (
    <section className="about-author section-padding">
      <div className="container with-pad">
        <div className="row lg-marg">
          <div className="col-lg-5 valign">
            <div className="profile-img">
              <div className="img">
                <img loading="lazy" src="/assets/imgs/header/p2.png" alt="" />
              </div>
              <span className="icon">
                <img loading="lazy" src="/assets/imgs/resume/icon1.png" alt="" />
              </span>
              <span className="icon">
                <img loading="lazy" src="/assets/imgs/resume/icon2.png" alt="" />
              </span>
              <span className="icon" id="photoshop-icon">
                <img loading="lazy" src="/assets/imgs/resume/icon3.png" alt="" />
              </span>
              <span className="icon">
                <img loading="lazy" src="/assets/imgs/tech/ts.svg" alt="" />
              </span>
            </div>
          </div>
          <div className="col-6 valign">
            <div className="cont">
              <h6 className="sub-title main-color mb-30">About Me</h6>
              <div className="text" style={{position: 'relative'}}>
                <h4 className="mb-30">
                  From idea to impact: products that move the numbers.
                </h4>
                <p>
                  With over a decade of experience, I help startups and enterprises turn ideas into web, mobile and AI products that perform. I've built everything from intuitive React and React Native interfaces to full-stack platforms and AI-powered automation. I care about what happens after launch: faster load times, higher engagement and systems that scale as you grow. Whether you need a polished mobile app, a complete product or smarter automation, I'll help you move the numbers that matter.
                </p>
                <div
                  className="profile-img full-width"
                  style={{ position: 'absolute', top: "-9rem", borderWidth: 0, height: 480 }}
                >
                  <span className="icon">
                    <img loading="lazy" src="/assets/imgs/tech/reactjs 1.svg" alt="" />
                  </span>
                  <span className="icon">
                    <img loading="lazy" src="/assets/imgs/tech/firebase.svg" alt="" />
                  </span>
                  <span className="icon" id="typescript-icon">
                    <img loading="lazy" src="/assets/imgs/tech/ts.svg" alt="" />
                  </span>
                  <span className="icon">
                    <img loading="lazy" src="/assets/imgs/tech/nextjs2.svg" alt="" />
                  </span>
                  {/* <span className="icon">
                    <img loading="lazy" src="/assets/imgs/tech/cypress.svg" alt="" />
                  </span> */}
                </div>

                <div className="numbers mt-50">
                  <div className="row lg-marg">
                    <div className="col-md-6">
                      <div className="item bord-thin-top pt-30 d-flex align-items-end mt-20">
                        <div>
                          <h3 className="fw-300 mb-10">100%</h3>
                          <h6 className="p-color sub-title">
                            Clients Satisfaction
                          </h6>
                        </div>
                        <div className="ml-auto">
                          <div className="icon-img-40">
                            <img loading="lazy" src="/assets/imgs/arw0.png" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="item bord-thin-top pt-30 d-flex align-items-end mt-20">
                        <div>
                          <h3 className="fw-300 mb-10">50+</h3>
                          <h6 className="p-color sub-title">
                            Projects Completed
                          </h6>
                        </div>
                        <div className="ml-auto">
                          <div className="icon-img-40">
                            <img loading="lazy" src="/assets/imgs/arw0.png" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
