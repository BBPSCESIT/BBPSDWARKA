import React, { useEffect, useState } from "react";
import AdmissionStyle from "../../Style/AdmissionStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import InnerPageBanner from "../../Common/InnerPageBanner";
import Container from "react-bootstrap/Container";
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import { FaDownload } from "react-icons/fa";
import axios from "axios";
import constants from "../../../services/constants";
import { getAllData } from "../../../services/routes.services";
import MetaTags from '../../Common/MetaTag.jsx';
import parse from "html-react-parser";

const TransferCertificateRoute = () => {
  const [admissionNo, setAdmissionNo] = useState("");
  const [certificateData, setCertificateData] = useState([]);
  const [matchedData, setMatchedData] = useState(null);
  const [loading, setLoading] = useState(false);
const [searched, setSearched] = useState(false);
const [pageData, setPageData] = useState({});

  useEffect(() => {
    getTransferCertificates();
    getTransferCertificatesbanner();
  }, []);

 const getTransferCertificatesbanner = async () => {
    try {
      setLoading(true);
      const res = await getAllData("school-transfer-certificate-banner");
      setPageData(res.data[0]);
           
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const getTransferCertificates = async () => {
    try {
      setLoading(true);
      const data = await getAllData("school-transfer-certificate");
            setCertificateData(data.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  setSearched(true);

  const found = certificateData.find(
    (item) =>
      item.field_admission_number.trim() === admissionNo.trim()
  );

  setMatchedData(found || null);
};

  return (
    <> <MetaTags
        title={pageData?.field_meta_title ?? pageData?.title}
        description={pageData?.field_meta_description ?? undefined}
        keywords={pageData?.field_meta_keywords ?? undefined}
        canonicalUrl={pageData?.field_canonical_url ?? undefined}
        ogType={pageData?.field_og_type ?? "website"}
      ogTitle={pageData?.field_og_title ?? pageData?.title}
      ogDescription={pageData?.field_og_description ?? undefined}
      ogUrl={pageData?.field_og_url ?? undefined}
      ogImage={
        pageData?.field_og_image_url
          ? `${constants.Image_BASE_URL}${pageData.field_og_image_url}`
          : undefined
      }
      schema={pageData?.field_og_scheema_code ?? undefined}
    />
    <div
      className={`transferCertificatePage ${AdmissionStyle.transferCertificatePage}`}
    >
      <InnerPageBanner
        pageBannerImg={ pageData?.field_upload_banner_tc  ? constants.Image_BASE_URL + pageData.field_upload_banner_tc  : "" }
  pageTitle={ typeof pageData?.title === "string" ? parse(pageData.title) : ""}
      />

      <section
        className={`lightGrayBg transferCertificateSection ${AdmissionStyle.transferCertificateSection} ${CommonStyle.spaceTB}`}
      >
        <Container className="containerBoxed">
          <div
            className={`transferCertificateBlock ${AdmissionStyle.transferCertificateBlock}`}
          >
            <div className={AdmissionStyle.transferCertificateForm}>
              <h2 className="f40">Download School Transfer Certificate</h2>

              <p>
                To download the Transfer Certificate, please fill out the form
                below with the required details.
              </p>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Admission No."
                  className="form-control"
                  value={admissionNo}
                  onChange={(e) => setAdmissionNo(e.target.value)}
                  required
                />

                <button type="submit" className="btn">
                  {loading ? "Loading..." : "Submit"}
                </button>
              </form>

              {matchedData && (
                <div className={AdmissionStyle.transferData}>
                  <div className={AdmissionStyle.adNumber}>
                    {matchedData.field_admission_number}
                  </div>

                  <a
                    href={`${constants.Image_BASE_URL}${matchedData.field_school_transfer_certificat}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${AdmissionStyle.downloadNow}`}
                  >
                    Download <FaDownload />
                  </a>
                </div>
              )}

             {searched && !loading && !matchedData && (
              <p className="text-danger mt-3">
                No Transfer Certificate found for this Admission Number.
              </p>
            )}
            </div>
          </div>
        </Container>
      </section>
    </div>
    </>
  );
};

export default TransferCertificateRoute;