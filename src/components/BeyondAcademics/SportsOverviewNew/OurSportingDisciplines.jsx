import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Tabs, Tab, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const OurSportingDisciplines = ({ detail }) => {

    const sportsData = detail?.view_1 || [];

    const indoorSports =
        sportsData.find(
            item => item.field_name_sport === "Indoor"
        )?.view || [];

    const outdoorSports =
        sportsData.find(
            item => item.field_name_sport?.toLowerCase().includes("outdoor")
        )?.view || [];

    const allSports = [...indoorSports, ...outdoorSports];

    const getImageUrl = (imagePath) => {
        if (!imagePath) return '';

        return imagePath.startsWith('http')
            ? imagePath
            : `${constants.Image_BASE_URL}${imagePath}`;
    };

    const renderSports = (sports) => {

        // Hide items with no image
        const validSports = sports.filter(
            sport => sport?.field_upload_image_sport_gallery
        );

        if (!validSports.length) {
            return (
                <div className="text-center py-4">
                    No sports available
                </div>
            );
        }

        return (
            <div className="row">
                {validSports.map((sport, index) => (
                    <div
                        className="col-lg-4 col-md-6 col-sm-12"
                        key={index}
                    >
                        <div className={AcademicsStyle.itemBlock}>
                            <figure className={AcademicsStyle.imgBlock}>
                                <img
                                    src={getImageUrl(
                                        sport.field_upload_image_sport_gallery
                                    )}
                                    alt={sport.field_name_sport_gallery || 'Sport'}
                                    className="img-fluid"
                                />
                            </figure>

                            <div className={AcademicsStyle.contentBlock}>
                                <h3>
                                    {parse(sport.field_name_sport_gallery)}
                                </h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <section
            className={`${AcademicsStyle.careerExplorationInitiatives} ${AcademicsStyle.sportsTab} ${CommonStyle.spaceTB}`}
        >
            <Container className="containerBoxed">

                <div
                    className={`text-center ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}
                >
                    <h2 className="textBlack">
                        {detail?.field_title_for_second_section_o
                            ? parse(detail.field_title_for_second_section_o)
                            : "Our Sporting Disciplines"}
                    </h2>
                </div>

                <Tabs className="schoolTabs">
                    <TabList>
                        <Tab>All Sports</Tab>
                        <Tab>Indoor</Tab>
                        <Tab>Outdoor Sports</Tab>
                    </TabList>

                    {/* All Sports */}
                    <TabPanel>
                        {renderSports(allSports)}
                    </TabPanel>

                    {/* Indoor Sports */}
                    <TabPanel>
                        {renderSports(indoorSports)}
                    </TabPanel>

                    {/* Outdoor Sports */}
                    <TabPanel>
                        {renderSports(outdoorSports)}
                    </TabPanel>
                </Tabs>

            </Container>
        </section>
    );
};

export default OurSportingDisciplines;