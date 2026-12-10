import React, { useState, useMemo } from 'react';
import PhotoGalleryStyle from '../../Style/PhotoGalleryStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import videoPlay from "../../../assets/images/videoPlay.svg";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';
import bydefault from "../../../assets/images/bbps-school-main-video.jpg";

const VideoGalleryList = ({data=[]}) => {
    const [selectedYear, setSelectedYear] = useState("All");

  // ✅ Get Unique Years from API
  const uniqueYears = useMemo(() => {
    const years = data
      ?.map(item => item.field_year_video)
      ?.filter(year => year && year !== "");

    return ["All", ...new Set(years)];
  }, [data]);

const getYouTubeThumbnail = (url) => {
    if (!url) return bydefault;

    let videoId = "";

    if (url.includes("youtu.be")) {
        videoId = url.split("youtu.be/")[1]?.split("?")[0];
    } else if (url.includes("youtube.com/watch")) {
        videoId = url.split("v=")[1]?.split("&")[0];
    }

    if (!videoId) return bydefault;

    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
};

  // ✅ Filter Data Based on Selected Year
  const filteredData = useMemo(() => {
    if (selectedYear === "All") return data;
    return data.filter(item => item.field_year_video === selectedYear);
  }, [selectedYear, data]);
    return (
     <section className={'lightGrayBg photoGalleryList ' + PhotoGalleryStyle.photoGalleryList + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
            <div className={'whiteBg applyOnlineBlock ' + PhotoGalleryStyle.galleryListBlock}>
                <div className="row topFilter">
                    <div className="col-sm-8">
                        <div className={'text-start ' + CommonStyle.titleBlock}>
                            <h2 className='textBlack'>Video Gallery</h2>
                        </div>
                    </div>
                    <div className="col-sm-4">
                    <div className={CommonStyle.filterSelect}>
                        <select
                        className="form-select"
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        >
                        {uniqueYears.map((year, index) => (
                            <option key={index} value={year}>
                            {year}
                            </option>
                        ))}
                        </select>
                    </div>
                    </div>
                    
                </div>
                <div className={PhotoGalleryStyle.galleryListGrid}>
                    <div className="row">
                       {data?.map((item, index) => {
                            const hasYouTubeUrl = !!item?.field_category_video_url;

                            const linkProps = hasYouTubeUrl
                                ? { to: `/video-gallery/${item.field_url_video}` }
                                : { to: `/video-gallery/${item.field_url_video}` };

                            return (
                            <div className="col-lg-4 col-sm-6" key={index}>
                                <Link
                                {...linkProps}
                                className={`${PhotoGalleryStyle.itemGrid} ${PhotoGalleryStyle.itemVideoGrid}`}
                                >
                                <div className={PhotoGalleryStyle.videoThumb}>
                                    <img
                                    className="img-fluid w-100"
                                    src={getYouTubeThumbnail(item?.field_category_video_url)}
                                    alt={parse(item.title)}
                                    />
                                    <img
                                    className={`img-fluid ${PhotoGalleryStyle.videoPlay}`}
                                    src={videoPlay}
                                    alt="Play Button"
                                    />
                                </div>

                                <div className={`btn ${CommonStyle.buttonLine} ${PhotoGalleryStyle.btnGrid}`}>
                                    <span>{parse(item.title)}</span>
                                </div>
                                </Link>
                            </div>
                            );
                            })}


                    </div>
                </div>
            </div>
        </Container>    
    </section>
    );
};
export default VideoGalleryList;
