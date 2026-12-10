import React, { useState, useEffect } from 'react';
import PhotoGalleryStyle from '../../Style/PhotoGalleryStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";

const AchieverGalleryList = () => {
  const [galleryData, setGalleryData] = useState([]);
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState('All');

  useEffect(() => {
    fetchPhotogalleryData();
  }, []);

  const fetchPhotogalleryData = async () => {
    try {
      const res = await getAllData("achiever-gallery");

      if (res?.data?.length) {
        const currentYear = new Date().getFullYear().toString();

        // ✅ Remove current year data
        const filteredData = res.data.filter(
          (item) => item.field_years !== currentYear
        );

        setGalleryData(filteredData);

        // ✅ Extract unique years (excluding current year)
        const uniqueYears = [
          ...new Set(filteredData.map((item) => item.field_years))
        ].sort((a, b) => b - a);

        setYears(uniqueYears);
      }
    } catch (error) {
      console.error("Photo Gallery API Error:", error);
    }
  };

  // ✅ Filter gallery by selected year
  const filteredGallery =
    selectedYear === 'All'
      ? galleryData
      : galleryData.filter(
          (item) => item.field_years === selectedYear
        );
console.log("Filtered Gallery:", filteredGallery);
  return (
    <section
      className={`lightGrayBg photoGalleryList ${PhotoGalleryStyle.photoGalleryList} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div
          className={`whiteBg applyOnlineBlock ${PhotoGalleryStyle.galleryListBlock}`}
        >

          {/* Header + Filter */}
          <div className="row topFilter">
            <div className="col-sm-8">
              <div className={`text-start ${CommonStyle.titleBlock}`}>
                <h2 className="textBlack">Achiever Gallery</h2>
              </div>
            </div>

            <div className="col-sm-4">
              <div className={CommonStyle.filterSelect}>
                <select
                  className="form-select"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  <option value="All">All</option>

                  {years.map((year, index) => (
                    <option key={index} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className={PhotoGalleryStyle.galleryListGrid}>
            <div className="row">
              {filteredGallery.map((item, index) => (
                <div className="col-lg-4 col-sm-6" key={index}>
                  <Link
                      to={
                        item.field_url_achiever
                          ? item.field_url_achiever
                          : " "
                      } className={PhotoGalleryStyle.itemGrid}>
                    <img
                      className="img-fluid w-100"
                      src={`${constants.Image_BASE_URL}${item.field_upload_image_achiever}`}
                      alt={item.title}
                    />

                    <div
                      className={`btn ${CommonStyle.buttonLine} ${PhotoGalleryStyle.btnGrid}`}
                    >
                      <span>{parse(item.title)}</span>
                    </div>
                  </Link>
                </div>
              ))}

              {!filteredGallery.length && (
                <p className="text-center mt-4">
                  No gallery found.
                </p>
              )}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default AchieverGalleryList;
