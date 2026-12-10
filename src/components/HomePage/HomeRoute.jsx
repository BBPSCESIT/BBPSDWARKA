import React, { useState, useEffect, Suspense, lazy } from "react";
import { useInView } from "react-intersection-observer";
import HomeStyle from "../Style/HomeStyle.module.css";
import Loader from "../Common/Loader.jsx";
import Error from "../Common/Error.jsx";
import { getHomeData } from "../../services/routes.services.js";

// Above the fold components (load immediately)
import HomeBanner from "./HomeBanner.jsx";
import Features from "./Features";
import About from "./About";
import OurSchoolTour from "./OurSchoolTour";
import OurPillars from "./OurPillars";
import constants from "../../services/constants.js";
import parse from "html-react-parser";  
import MetaTags from '../Common/MetaTag.jsx';
// Lazy loaded components (below the fold)
// const OurSchoolTour = lazy(() => import("./OurSchoolTour"));
// const OurPillars = lazy(() => import("./OurPillars"));
const OurSchools = lazy(() => import("./OurSchools"));
const OurPresence = lazy(() => import("./OurPresence.jsx"));
const Awards = lazy(() => import("./Awards"));
const FeaturedNewsEvents = lazy(() => import("./FeaturedNewsEvents"));
const ActivityCentre = lazy(() => import("./ActivityCentre"));
const HeadmasterSpeaks = lazy(() => import("./HeadmasterSpeaks"));
const AdmissionsOpen = lazy(() => import("./AdmissionsOpen"));
const CelebratedAlumni = lazy(() => import("./CelebratedAlumni"));

// Wrapper for lazy-loaded sections
const LazySection = ({ children }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "200px",
  });

  return (
    <div ref={ref}>
      {inView ? <Suspense fallback={<Loader />}>{children}</Suspense> : null}
    </div>
  );
};

const HomeRoute = () => {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Declarative endpoint configuration for robust data fetching
    const dataEndpoints = [
      { key: "banner", endpoint: "home-page-banner", isArray: true },
      { key: "highlights", endpoint: "highlights", isArray: true },
      { key: "location", endpoint: "glady-dhank-oachghat", isArray: true },
      { key: "about", endpoint: "about-us" },
      { key: "pillars", endpoint: "our-pillars" },
      // { key: "presence", endpoint: "our-presence" },
      { key: "ournetwork", endpoint: "our-network" },
      { key: "awards", endpoint: "awards" },
      { key: "news", endpoint: "featured-news-events-home" },
      { key: "admission", endpoint: "about-admission" },
      { key: "headMaster", endpoint: "headmaster-speaks", isArray: true },
      { key: "activity", endpoint: "activity-center-home-page" },
      { key: "school", endpoint: "our-school", isView: true },
      { key: "alumni", endpoint: "celebrated-alumni" },
    ];

    const fetchData = async () => {
      try {
        const responses = await Promise.all(
          dataEndpoints.map((e) => getHomeData(e.endpoint))
        );

        const newHomeData = responses.reduce((acc, response, index) => {
          const { key, isArray, isView } = dataEndpoints[index];
          let value;

          if (isView) value = response?.data?.[0]?.view || [];
          else if (isArray) value = response?.data || [];
          else value = response?.data?.[0] || {};
          
          acc[key] = value;
          return acc;
        }, {});

        setHomeData(newHomeData);
      } catch (err) {
        console.error("API Error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;
  if (error) return <Error />;
  // Configuration for lazy-loaded sections to simplify JSX
  const lazySections = [
    // { id: "school-tour", Component: OurSchoolTour, props: {} },
    // { id: "pillars", Component: OurPillars, props: { data: homeData?.pillars } },
    
    { id: "ournetwork", Component: OurPresence, props: { mapData: homeData?.ournetwork, data:homeData?.ournetwork } },
    { id: "schools", Component: OurSchools, props: { mapData: homeData?.presence, data: homeData?.school } },
    { id: "awards", Component: Awards, props: { data: homeData?.awards } },
    { id: "activity", Component: ActivityCentre, props: { data: homeData?.activity } },
    // { id: "news", Component: FeaturedNewsEvents, props: { data: homeData?.news } },
    { id: "headmaster", Component: HeadmasterSpeaks, props: { data: homeData?.headMaster } },
    // { id: "admissions", Component: AdmissionsOpen, props: { data: homeData?.admission } },
    { id: "alumni", Component: CelebratedAlumni, props: { data: homeData?.alumni } },
  ];

  return (
    <div className={HomeStyle.homePage}>
      {/* Above The Fold */}
      <HomeBanner data={homeData?.banner} />
      <Features
        dataHighlight={homeData?.highlights}
        dataLocation={homeData?.location}
      />
      <div className={HomeStyle.aboutBg}>
        <About data={homeData?.about} />
        <OurSchoolTour />
        <OurPillars data={homeData?.pillars} />
      </div>
      {lazySections.map(({ id, Component, props }) => (
        <div key={id}>
            <Component {...props} />
        </div>
      ))}
      {/* Below The Fold (Lazy Rendered) */}
      {/* {lazySections.map(({ id, Component, props }) => (
        <LazySection key={id}>
          <Component {...props} />
        </LazySection>
      ))} */}
    </div>
  );
};

export default HomeRoute;
