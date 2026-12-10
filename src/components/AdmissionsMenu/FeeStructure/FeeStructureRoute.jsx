import React, { useState, useEffect } from 'react';
import AdmissionStyle from '../../Style/AdmissionStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import Container from 'react-bootstrap/Container';
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";

const FeeStructureRoute = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetchFeeStructureData();
  }, []);

  const fetchFeeStructureData = async () => {
    try {
      const res = await getAllData("fee-structure");
      if (res?.data?.length) {
        setPageData(res.data[0]);
      }
    } catch (error) {
      console.error("Fee Structure API Error:", error);
    }
  };

  return (
    <div className={'feeStructurePage ' + AdmissionStyle.feeStructurePage}>
      
      {/* Banner */}
      <InnerPageBanner
        pageBannerImg={ pageData?.field_upload_banner_image_fee? constants.Image_BASE_URL + pageData.field_upload_banner_image_fee: boardingLifeBanner}
        pageTitle={pageData?.title}
      />

      <section className={'lightGrayBg uspBlock ' + AdmissionStyle.uspBlock + ' ' + CommonStyle.spaceTB}>
        <Container className="containerBoxed">
          <div className={'whiteBg feeStructureBlock ' + AdmissionStyle.feeStructureBlock}>
            
            <div className={'text-start ' + CommonStyle.titleBlock}>
              <h2 className="textBlack">{pageData?.title}</h2>
            </div>

            {/* 🔥 Dynamic HTML from API */}
            {pageData?.body && parse(pageData.body)}

          </div>
        </Container>
      </section>
    </div>
  );
};

export default FeeStructureRoute;
