import React, { useEffect, useState } from 'react';
import FeaturedNewsStyle from '../Style/FeaturedNewsStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import InnerPageBanner from "../Common/InnerPageBanner";
import Container from 'react-bootstrap/Container';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import awardsDetailBanner from "../../assets/images/awardsDetailBanner.webp";
import constants from '../../services/constants';
import { getAllData } from '../../services/routes.services.js';
import parse from "html-react-parser";

const AwardsDetailRoute = () => {
  const { slug } = useParams();

  const [award, setAward] = useState(null);
  const [bannerImage, setBannerImage] = useState(awardsDetailBanner);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAwardDetail();
  }, [slug]);

  const getAwardDetail = async () => {
    
    try {
      setLoading(true);

      const response = await getAllData("awards-page");

      const data = response.data?.[0];

      if (
        data?.field_upload_banner_image_awards
      ) {
        setBannerImage(
          constants.Image_BASE_URL +
            data.field_upload_banner_image_awards
        );
      }

      let selectedAward = null;

      data?.view?.forEach((tab) => {
        tab?.view?.forEach((item) => {
          if (item.field_url_awards_page === slug) {
            selectedAward = item;
          }
        });
      });

      setAward(selectedAward);
    } catch (error) {
      console.error('Error fetching award detail:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  if (!award) {
    return (
      <div className="text-center py-5">
        Award not found.
      </div>
    );
  }

  return (
    <div className={`newsPage ${FeaturedNewsStyle.newsPage}`}>
      <InnerPageBanner
        pageBannerImg={bannerImage}
        pageTitle="Awards"
      />

      <section
        className={`lightGrayBg newsList ${FeaturedNewsStyle.newsList} ${CommonStyle.spaceTB}`}
      >
        <Container className="containerBoxed">
          <div
            className={`whiteBg newsDetail ${FeaturedNewsStyle.newsListBlock}`}
          >
            <h2 className={`${FeaturedNewsStyle.awardTitle}`}>
              {typeof award?.field_title_awards_page === "string" ? parse(award.field_title_awards_page) : ""}
                                
            </h2>
            <div className='text-center'>
              {award.field_upload_image_awards_page && (
                <img
                  className="img-fluid"
                  src={
                    constants.Image_BASE_URL +
                    award.field_upload_image_awards_page
                  }
                  alt={award.field_title_awards_page}
                />
              )}
            </div>

            <div
              dangerouslySetInnerHTML={{
                __html:
                  award.field_description_awards_page,
              }}
            />
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AwardsDetailRoute;