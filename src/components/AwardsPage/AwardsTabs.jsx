import React from "react";
import FeaturedNewsStyle from '../Style/FeaturedNewsStyle.module.css';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from "../Style/CommonStyle.module.css";
import Container from 'react-bootstrap/Container';
import { Tabs, Tab, TabList, TabPanel } from "react-tabs";
import awardBg from "../../assets/images/awardBg.jpg";
import "react-tabs/style/react-tabs.css";
import constants from "../../services/constants";
import parse from "html-react-parser";
import { Link } from 'react-router-dom'; 

const AwardsTabs = ({ data ,pageBannerImg}) => {
  // if (!data || !data.length) return null;
  // console.log(data);
  const awards = data;

  return (
    <section className={'lightGrayBg newsList ' + FeaturedNewsStyle.newsList + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}>
        <div className={'whiteBg newsListBlock ' + FeaturedNewsStyle.newsListBlock}>
          {/* TITLE */}
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">{awards?.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: awards?.body }} />
          </div>

          {/* TABS */}
        <Tabs className="schoolTabs">
            <TabList>
              {awards?.view.map((tab) => (
                <Tab key={tab.id}>{parse(String(tab.field_tab_name))}</Tab>
              ))}
            </TabList>

            {awards?.view.map((tab) => (
              <TabPanel key={tab.id}>
              <div className={FeaturedNewsStyle.newsGrid}>
                <div className="row">
                  {tab.view.map((item, index) => (
                    <div className="col-xl-4 col-md-6" key={index}>
                      <div className={HomeStyle.newsElementMain + ' ' + FeaturedNewsStyle.newsElementMain}>
                      <Link  to={item.field_url_awards_page
                            ? `/awards-detail/${item.field_url_awards_page}`
                            : '#'
                          }
                       state={{
                          bannerImage: pageBannerImg,
                        }}
                      className={HomeStyle.newsElement + ' ' + FeaturedNewsStyle.newsElement}>
                        <figure>
                          <img
                            src={`${constants.Image_BASE_URL}${item.field_upload_image_awards_page}`}
                            alt={item.field_title_awards_page}
                            className="w-100 img-fluid"
                          />
                        </figure>
                        <div className={HomeStyle.newsContent}>
                            <h3>
                              {typeof item?.field_title_awards_page === "string" ? parse(item.field_title_awards_page) : ""}
                             
                            </h3>

                            <div className={FeaturedNewsStyle.threelineclamp}
                              dangerouslySetInnerHTML={{
                                __html: item.field_description_awards_page,
                              }}
                            />
                            <div className={CommonStyle.readMore}>
                                Read more
                            </div>
                          </div>
                      </Link>
                      </div>
                  </div>
                  ))}
                </div>
                </div>
              </TabPanel>
            ))}
          </Tabs>
        </div>
      </Container>    
    </section>
  );
};

export default AwardsTabs;
