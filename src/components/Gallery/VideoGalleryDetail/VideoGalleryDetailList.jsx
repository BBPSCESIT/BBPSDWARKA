import React, { useState } from "react";
import PhotoGalleryStyle from "../../Style/PhotoGalleryStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import Container from "react-bootstrap/Container";
import Modal from "react-bootstrap/Modal";
import parse from "html-react-parser";
import videoPlay from "../../../assets/images/videoPlay.svg";
import bydefault from "../../../assets/images/bbps-school-main-video.webp";

const VideoGalleryDetailList = ({ gallery }) => {
  const [show, setShow] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState("");

  // Extract YouTube Video ID
  const getYouTubeVideoId = (url) => {
    if (!url) return "";

    try {
      const parsedUrl = new URL(url);

      // youtu.be
      if (parsedUrl.hostname.includes("youtu.be")) {
        return parsedUrl.pathname.substring(1);
      }

      // youtube.com/watch?v=
      if (parsedUrl.searchParams.get("v")) {
        return parsedUrl.searchParams.get("v");
      }

      // youtube.com/embed/
      if (parsedUrl.pathname.includes("/embed/")) {
        return parsedUrl.pathname.split("/embed/")[1].split("/")[0];
      }

      // youtube.com/shorts/
      if (parsedUrl.pathname.includes("/shorts/")) {
        return parsedUrl.pathname.split("/shorts/")[1].split("/")[0];
      }
    } catch (error) {
      console.error("Invalid URL:", url);
    }

    return "";
  };

  const isYouTubeUrl = (url) => !!getYouTubeVideoId(url);

  const isGoogleDriveUrl = (url) => {
    if (!url) return false;

    try {
      const parsedUrl = new URL(url);
      return parsedUrl.hostname.includes("drive.google.com");
    } catch (error) {
      console.error("Invalid URL:", url);
      return false;
    }
  };

  const handleShow = (videoUrl) => {
    if (isYouTubeUrl(videoUrl)) {
      // YouTube link -> open in the modal iframe
      setSelectedVideo(videoUrl);
      setShow(true);
    } else if (isGoogleDriveUrl(videoUrl)) {
      // Google Drive link -> open in a new tab
      window.open(videoUrl, "_blank", "noopener,noreferrer");
    } else if (videoUrl) {
      // Any other link -> open in a new tab
      window.open(videoUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleClose = () => {
    setShow(false);
    setSelectedVideo("");
  };

  const getYouTubeThumbnail = (url) => {
    const videoId = getYouTubeVideoId(url);

    if (!videoId) {
      return bydefault;
    }

    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  const getEmbedUrl = (url) => {
    const videoId = getYouTubeVideoId(url);

    if (!videoId) return "";

    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  };

  return (
    <section
      className={`lightGrayBg photoGalleryList ${PhotoGalleryStyle.photoGalleryList} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div
          className={`whiteBg ${PhotoGalleryStyle.galleryListBlock}`}
        >
          <div className="row topFilter">
            <div className="col-sm-8">
              <h2 className="f40">
                {gallery?.title ? parse(gallery.title) : ""}
              </h2>
            </div>
          </div>

          <div className={PhotoGalleryStyle.galleryListGrid}>
            <div className="row">
              {gallery?.view?.map((item, index) => (
                <div className="col-lg-4 col-md-6" key={index}>
                  <div
                    className={`${PhotoGalleryStyle.itemGrid} ${PhotoGalleryStyle.itemVideoGrid}`}
                    style={{ position: "relative", cursor: "pointer" }}
                  >
                    <div className={PhotoGalleryStyle.videoThumb}>
                        <img
                        className="img-fluid w-100"
                          src={getYouTubeThumbnail(item.field_video_url)}
                          alt="Video Thumbnail"
                        />
                        <img
                        className={`img-fluid ${PhotoGalleryStyle.videoPlay}`}
                        src={videoPlay}
                        alt="Play Button"
                        onClick={() => handleShow(item.field_video_url)}
                        />
                      </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        size="lg"
        className="schoolTourModal"
      >
        <Modal.Header closeButton />

        <Modal.Body className="p-0">
          {selectedVideo && (
            <iframe
              width="100%"
              height="500"
              src={getEmbedUrl(selectedVideo)}
              title="YouTube Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default VideoGalleryDetailList;
