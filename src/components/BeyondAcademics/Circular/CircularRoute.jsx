import React, { useEffect, useMemo, useState } from "react";
import BeyondAcademicsStyle from "../../Style/BeyondAcademicsStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import InnerPageBanner from "../../Common/InnerPageBanner";
import Container from "react-bootstrap/Container";
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import constants from "../../../services/constants";
import { getAllData } from "../../../services/routes.services";
import MetaTags from '../../Common/MetaTag.jsx';
import parse from "html-react-parser";

const CircularRoute = () => {
  const [circulars, setCirculars] = useState([]);
    const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  useEffect(() => {
    fetchCirculars();
    fetchCircularsbanner();
  }, []);

  const fetchCirculars = async () => {
    try {
      const data = await getAllData("circular");
      console.log("Circular Data:", data);
      setCirculars(data.data || []);
    } catch (err) {
      console.error("Error fetching circulars:", err);
    } finally {
      setLoading(false);
    }
  };

   const fetchCircularsbanner = async () => {
    try {
      const data = await getAllData("circular-banner");
    
      setPageData(data.data[0] || []);
    } catch (err) {
      console.error("Error fetching circulars:", err);
    } finally {
      setLoading(false);
    }
  };
 
  // Unique Months
  const months = useMemo(() => {
    return [...new Set(circulars.map((item) => item.field_month))];
  }, [circulars]);

  // Unique Years
  const years = useMemo(() => {
    return [...new Set(circulars.map((item) => item.field_years_circular))].sort(
      (a, b) => b - a
    );
  }, [circulars]);

  // Filter Data
  const filteredCirculars = circulars.filter((item) => {
    const monthMatch = selectedMonth
      ? item.field_month === selectedMonth
      : true;

    const yearMatch = selectedYear
      ? item.field_years_circular.toString() === selectedYear
      : true;

    return monthMatch && yearMatch;
  });

  return (
    <>
      <MetaTags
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
    <div className={`circularPage ${BeyondAcademicsStyle.circularPage}`}>
       <InnerPageBanner
        pageBannerImg={ pageData?.field_upload_banner_image_circul  ? constants.Image_BASE_URL + pageData.field_upload_banner_image_circul  : "" }
  pageTitle={ typeof pageData?.title === "string" ? parse(pageData.title) : ""}      />

      <section
        className={`lightGrayBg circularList ${BeyondAcademicsStyle.circularList} ${CommonStyle.spaceTB}`}
      >
        <Container className="containerBoxed">
          <div className={`whiteBg ${BeyondAcademicsStyle.circularCenterBlock}`}>
            <div className="row topFilter">
              <div className="col-md-6">
                <div className={`text-start ${CommonStyle.titleBlock}`}>
                  <h2 className="textBlack">Circular</h2>
                </div>
              </div>

              <div className="col-md-6">
                <div className={CommonStyle.filterSelect}>
                  <select
                    className="form-select"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                  >
                    <option value="">Select Month</option>

                    {months.map((month) => (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    ))}
                  </select>

                  <select
                    className="form-select"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                  >
                    <option value="">Select Year</option>

                    {years.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="table-responsive tabeTheme">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th className="nowrap">SL No.</th>
                    <th>Detail</th>
                    <th>Download</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="3" className="text-center">
                        Loading...
                      </td>
                    </tr>
                  ) : filteredCirculars.length > 0 ? (
                    filteredCirculars.map((item, index) => (
                      <tr key={item.nid}>
                        <td>{index + 1}</td>

                        <td>{ typeof item?.title === "string" ? parse(item.title) : ""}</td>

                        <td>
                          {item.view?.length > 0 ? (
                            <a
                              href={`${constants.Image_BASE_URL}${item.view[0].field_upload_file_circular}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View
                            </a>
                          ) : (
                            "-"
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No Circular Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>
    </div>
    </>
  );
};

export default CircularRoute;