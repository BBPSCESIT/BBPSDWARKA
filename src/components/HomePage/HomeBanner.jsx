import React from "react";
import HomeStyle from "../Style/HomeStyle.module.css";
import Carousel from "react-bootstrap/Carousel";
import Container from "react-bootstrap/Container";
import constants from "../../services/constants";
import { motion } from "framer-motion";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";

const HomeBanner = React.memo(({ data = [] }) => {
  if (!data.length) return null;

  return (
    <section className={`homeBannerBlock ${HomeStyle.homeBannerBlock}`}>
      <Carousel
        fade
        indicators
        interval={5000}
        pause={false}
        touch
      >
        {data.map((item, index) => {
          const imageUrl =
            constants.Image_BASE_URL +
            item?.field_upload_banner_image;

          return (
            <Carousel.Item key={index}>
              <div className={`slideContainer ${HomeStyle.slideContainer}`}>
                <img
                  className={`img-fluid w-100 ${HomeStyle.bannerImg}`}
                  src={imageUrl}
                  alt={item?.title || "School Banner"}
                  
                  /* 🔥 LCP Optimization */
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"

                  /* 🔥 Prevent Layout Shift */
                  width="1920"
                  height="800"
                />

                <div className={`slideCaption ${HomeStyle.slideCaption}`}>
                  <Container className={`containerBoxed bannerContainer ${HomeStyle.bannerContainer}`}>
                    <div className={`slideContent ${HomeStyle.slideContent}`}>
                      <h1 data-aos="fade-up">{item?.title}</h1>
                      <p data-aos="fade-up" data-aos-delay="400">{item?.field_subtitle}</p>
                 {item.view?.some(
                        (link) => link?.field_title_banner?.trim() !== ""
                      ) && (
                        <div
                          className={HomeStyle.bannerBtn}
                          data-aos="fade-up"
                          data-aos-delay="600"
                        >
                          {item.view
                            ?.filter((link) => link?.field_title_banner?.trim() !== "")
                            .map((link, idx) => (
                              <Link
                                to={link?.field_url_banner}
                                key={idx}
                                className={`${HomeStyle.heroBtn} ${HomeStyle.bookBtn}`}
                              >
                                {link?.field_title_banner}
                                <span className={HomeStyle.icon}>
                                  <HiOutlineArrowNarrowRight />
                                </span>
                              </Link>
                            ))}
                        </div>
                      )}
                    </div>
                  </Container>
                </div>
              </div>
            </Carousel.Item>
          );
        })}
      </Carousel>
    </section>
  );
});

export default HomeBanner;
