import React from "react";
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from "react-bootstrap/Container";
import { Tabs, Tab, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import parse from "html-react-parser";
import constants from "../../../services/constants";

const SchoolTabs = ({ data }) => {

  return (
    <section className={"lightGrayBg schoolBlock grayBlock " + AcademicsStyle.schoolBlock + " " + CommonStyle.spaceTB}>
      <Container className={"containerBoxed"}>
        <div className={`whiteBg ${CommonStyle.whiteBlock}`}>

          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">Our School</h2>
          </div>

        <Tabs className="schoolTabs">

        {/* Tabs */}
        <TabList>
          {data?.map((item, index) => (
            <Tab key={index}>
              {item?.field_school_name_tab && parse(item.field_school_name_tab)}
            </Tab>
          ))}
        </TabList>

        {/* Tab Content */}
        {data?.map((item, index) => (
          <TabPanel key={index}>
            {item?.view?.map((content, i) => (
              <div className={AcademicsStyle.schoolTabContent} key={i}>
                <div className="row align-items-center">

                  <div className="col-lg-5">
                    <figure className={AcademicsStyle.imgBlock}>
                      <img
                        className="img-fluid w-100"
                        loading="lazy"
                        src={
                          constants.Image_BASE_URL +
                          content?.field_upload_image_curriculum
                        }
                        alt={item?.field_school_name_tab}
                      />
                    </figure>
                  </div>

                  <div className="col-lg-7">
                    <div className={AcademicsStyle.contentBlock}>
                      <h3>
                        {item?.field_school_name_tab &&
                          parse(item.field_school_name_tab)}
                      </h3>

                      {content?.field_details_curriculum &&
                        parse(content.field_details_curriculum)}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </TabPanel>
        ))}

      </Tabs>
        </div>
      </Container>
    </section>
  );
};

export default SchoolTabs;