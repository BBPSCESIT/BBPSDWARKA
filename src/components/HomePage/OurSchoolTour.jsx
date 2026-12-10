import React, { useEffect, useState } from "react";
import HomeStyle from "../Style/HomeStyle.module.css";
import CommonStyle from "../Style/CommonStyle.module.css";
import Container from "react-bootstrap/Container";
import Modal from "react-bootstrap/Modal";
import playButton from "../../assets/images/play-button.svg";
import schoolTourPoster from "../../assets/images/schoolTourPoster.jpg";
import schoolTourVideo from "../../assets/images/schoolTour.mp4";
import { getAllData } from "../../services/routes.services";
import constants from "../../services/constants";
import parse from "html-react-parser";

const OurSchoolTour = () => {
  const [show, setShow] = useState(false);
  const [pageData, setPageData] = useState({});

  useEffect(() => {
    fetchVideoData();
  }, []);

  const fetchVideoData = async () => {
    try {
      const res = await getAllData("home-page-video");

      if (res?.data?.length > 0) {
        setPageData(res.data[0]);
      }
    } catch (error) {
      console.error("Home Page Video API Error:", error);
    }
  };

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // ===========================
  // Extract Youtube Video Id
  // ===========================
  const getYoutubeVideoId = (url) => {
    if (!url) return "";

    const regExp =
      /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;

    const match = url.match(regExp);

    return match && match[1] ? match[1] : "";
  };

  // ===========================
  // Youtube Embed URL
  // ===========================
  const getYoutubeEmbedUrl = (url) => {
    const id = getYoutubeVideoId(url);
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : "";
  };

  // ===========================
  // Youtube Thumbnail
  // ===========================
  const getYoutubeThumbnail = (url) => {
    const id = getYoutubeVideoId(url);
    return id
      ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
      : "";
  };

  // ===========================
  // Dynamic Banner Image
  // Priority
  // 1. Uploaded Thumbnail
  // 2. Youtube Thumbnail
  // 3. Static Image
  // ===========================
  const bannerImage =
    pageData?.field_thumb_image &&
    pageData.field_thumb_image.trim() !== ""
      ? `${constants.Image_BASE_URL}${pageData.field_thumb_image}`
      : pageData?.field_video_url &&
        getYoutubeThumbnail(pageData.field_video_url)
      ? getYoutubeThumbnail(pageData.field_video_url)
      : schoolTourPoster;

  const uploadedVideo = pageData?.field_upload_video || "";
  const embedCode = pageData?.field_video_embedded_code || "";
  const youtubeUrl = pageData?.field_video_url || "";

  return (
    <>
      <section
        className={"schoolTourBlock " + HomeStyle.schoolTourBlock}
      >
        <Container className={"containerBoxed containerSpace"}>
          <div
            className={HomeStyle.videoBlock}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <img
              src={bannerImage}
              className={
                "img-fluid w-100 " + HomeStyle.schoolTourImg
              }
              alt={pageData?.title || "School Tour"}
            />

            <div className={HomeStyle.videoBlockInner}>
              <div
                className={
                  CommonStyle.titleBlock +
                  " " +
                  HomeStyle.titleBlock
                }
              >
                <h2 className="textWhite">
                  <img
                    src={playButton}
                    alt="Play Button"
                    className="img-fluid"
                    onClick={handleShow}
                    style={{ cursor: "pointer" }}
                  />

                  <span>
                    {pageData?.field_subtitle_video
                      ? parse(pageData.field_subtitle_video)
                      : (
                        <>
                          Our School <br />
                          Tour
                        </>
                      )}
                  </span>
                </h2>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Modal
        size="xl"
        centered
        className="schoolTourModal"
        show={show}
        onHide={handleClose}
      >
        <Modal.Header closeButton />

        <Modal.Body>

          {/* ===========================
              1. Uploaded Video
          ============================ */}
          {uploadedVideo.trim() !== "" ? (
            <video
              controls
              autoPlay
              width="100%"
              poster={bannerImage}
            >
              <source
                src={`${constants.Image_BASE_URL}${uploadedVideo}`}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>

          ) : embedCode.trim() !== "" ? (

            /* ===========================
               2. Embedded Code
            ============================ */

            <div>{parse(embedCode)}</div>

          ) : youtubeUrl.trim() !== "" ? (

            /* ===========================
               3. Youtube URL
            ============================ */

            <iframe
              width="100%"
              height="550"
              src={getYoutubeEmbedUrl(youtubeUrl)}
              title="School Tour"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>

          ) : (

            /* ===========================
               4. Static Video
            ============================ */
  <iframe
              width="100%"
              height="600"
              src={`https://www.youtube.com/embed/HOqN1X-vMYw?autoplay=1&rel=0`}
              title="School Tour"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>

          )}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default OurSchoolTour;