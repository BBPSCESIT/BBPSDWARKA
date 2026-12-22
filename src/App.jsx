import { useState, useEffect } from "react";
import { Routes, Route, Outlet, useLocation  } from "react-router-dom";
import AOS from "aos";
import ScrollTop from "./components/Common/ScrollTop.jsx";
// import DynamicHtmlPage from "./components/Common/DynamicHtmlPage.jsx";
// import AnnouncementPopup from "./components/Common/AnnouncementPopup/AnnouncementPopup.jsx";
import SeoFallback from "./components/Common/SeoFallback.jsx";
import NotFound from "./components/Common/NotFound.jsx";
// import Header from "./components/Common/header/header.jsx";
// import Footer from "./components/Common/footer/footer.jsx";
import Layout from "./Layout"; 
// Home Page Route
import HomeRoute from "./components/HomePage/HomeRoute.jsx";

// About Menu Routes
import LeadershipGovernanceRoute from "./components/AboutMenu/LeadershipGovernance/LeadershipGovernanceRoute.jsx";
import CampusFacilitiesRoute from "./components/AboutMenu/CampusFacilities/CampusFacilitiesRoute.jsx";
import MandatoryDisclosureRoute from "./components/AboutMenu/MandatoryDisclosure/MandatoryDisclosureRoute.jsx";
import SchoolGlanceRoute from "./components/AboutMenu/SchoolGlance/SchoolGlanceRoute.jsx";
import VisionMissionRoute from "./components/AboutMenu/VisionMission/VisionMissionRoute.jsx";
import MessageFromPresidentRoute from "./components/AboutMenu/MessageFromPresident/MessageFromPresidentRoute.jsx";
import OurPhilosophyCareNewRoute from "./components/AboutMenu/OurPhilosophyCareNew/OurPhilosophyCareNewRoute.jsx";
import FacultyNewRoute from "./components/AboutMenu/FacultyNew/FacultyNewRoute.jsx";
import SchoolHistoryNewRoute from "./components/AboutMenu/SchoolHistoryNew/SchoolHistoryNewRoute.jsx";
import AccreditationAffiliationsNewRoute from "./components/AboutMenu/AccreditationAffiliationsNew/AccreditationAffiliationsNewRoute.jsx";

// Academics Menu Routes
import AcademicSupportRoute from "./components/AcademicsMenu/AcademicSupport/AcademicSupportRoute.jsx";
import AcademicCalendarRoute from "./components/AcademicsMenu/AcademicCalendar/AcademicCalendarRoute.jsx";
import OurSchoolRoute from "./components/AcademicsMenu/OurSchool/OurSchoolRoute.jsx";
import AcademicCalendarNewRoute from "./components/AcademicsMenu/AcademicCalendar/AcademicCalendarNewRoute.jsx";
import AcademicCalendarNew_1Route from "./components/AcademicsMenu/AcademicCalendar/AcademicCalendarNew_1Route.jsx";
import BoardResultsNewRoute from "./components/AcademicsMenu/BoardResultsNew/BoardResultsNewRoute.jsx";
import AssessmentPolicyNewRoute from "./components/AcademicsMenu/AssessmentPolicyNew/AssessmentPolicyNewRoute.jsx";
import CollegeCareerCounselingNewRoute from "./components/AcademicsMenu/CollegeCareerCounselingNew/CollegeCareerCounselingNewRoute.jsx";
import TeachingLearningApproachNewRoute from "./components/AcademicsMenu/TeachingLearningApproachNew/TeachingLearningApproachNewRoute.jsx";
import CurriculumOverviewNewRoute from "./components/AcademicsMenu/CurriculumOverviewNew/CurriculumOverviewNewRoute.jsx";

// Boarding Life Menu Routes
import LifeBBPSsolanRoute from "./components/BoardingLifeMenu/LifeBBPSsolan/LifeBBPSsolanRoute.jsx";
import DailyScheduleRoute from "./components/BoardingLifeMenu/DailySchedule/DailyScheduleRoute.jsx";
import DiningNutritionRoute from "./components/BoardingLifeMenu/DiningNutrition/DiningNutritionRoute.jsx";
import PrefectCouncilRoute from "./components/BoardingLifeMenu/PrefectCouncil/PrefectCouncilRoute.jsx";
import HealthSafetyRoute from "./components/BoardingLifeMenu/HealthSafety/HealthSafetyRoute.jsx";
import DormitoriesRoute from "./components/BoardingLifeMenu/Dormitories/DormitoriesRoute.jsx";
import OurHouseRoute from "./components/BoardingLifeMenu/OurHouse/OurHouseRoute.jsx";

// Testimonials Routes
import TestimonialsRoute from "./components/Testimonials/TestimonialsRoute.jsx";

// Celebrated Alumni Routes
import CelebratedAlumniRoute from "./components/CelebratedAlumni/CelebratedAlumniRoute.jsx";

// Admissions Menu Routes
import WhyChooseRoute from "./components/AdmissionsMenu/WhyChoose/WhyChooseRoute.jsx";
import FaqRoute from "./components/AdmissionsMenu/FAQ/FaqRoute.jsx";
import FeeStructureRoute from "./components/AdmissionsMenu/FeeStructure/FeeStructureRoute.jsx";
import ApplyOnlineRoute from "./components/AdmissionsMenu/ApplyOnline/ApplyOnlineRoute.jsx";
import VisitOurCampusRoute from "./components/AdmissionsMenu/VisitOurCampus/VisitOurCampusRoute.jsx";
import EntranceRequirementsRoute from "./components/AdmissionsMenu/EntranceRequirements/EntranceRequirementsRoute.jsx";
import ScholarshipsFinancialAidRoute from "./components/AdmissionsMenu/ScholarshipsFinancialAid/ScholarshipsFinancialAidRoute.jsx";
import AdissionsNewRoute from "./components/AdmissionsMenu/AdmissionsNew/AdmissionsNewRoute.jsx";
import BalVatikaAdmissions from "./components/AdmissionsMenu/BalVatikaAdmissions/BalVatikaAdmissions.jsx";
import TransferCertificateRoute from "./components/AdmissionsMenu/TransferCertificate/TransferCertificateRoute.jsx";

// Awards Routes
import AwardsRoute from "./components/AwardsPage/AwardsRoute.jsx";
import AwardsDetailRoute from "./components/AwardsPage/AwardsDetailRoute.jsx";

// Beyond Academics Menu Routes
import BeyondAcademicsRoute from "./components/BeyondAcademics/BeyondAcademics/BeyondAcademicsRoute.jsx";
import OutwardBoundRoute from "./components/BeyondAcademics/OutwardBound/OutwardBoundRoute.jsx";
import SportsOverviewNewRoute from "./components/BeyondAcademics/SportsOverviewNew/SportsOverviewNewRoute.jsx";
import CoCurricularNewRoute from "./components/BeyondAcademics/CoCurricularNew/CoCurricularNewRoute.jsx";
import AchieversRoute from "./components/BeyondAcademics/Achievers/AchieversRoute.jsx";
import PublicationsRoute from "./components/BeyondAcademics/Publications/PublicationsRoute.jsx";
import CircularRoute from "./components/BeyondAcademics/Circular/CircularRoute.jsx";
import WorkshopsRoute from "./components/BeyondAcademics/Workshops/WorkshopsRoute.jsx";
import WebinarsRoute from "./components/BeyondAcademics/Webinars/WebinarsRoute.jsx";

// Contact us Menu Routes
import ContactDetailsRoute from "./components/ContactUs/ContactDetails/ContactDetailsRoute.jsx";
import ParentEngagementRoute from "./components/ContactUs/ParentEngagement/ParentEngagementRoute.jsx";
import EnquiryFormRoute from "./components/ContactUs/EnquiryForm/EnquiryFormRoute.jsx";

// Photo Gallery Menu Routes
import PhotoGalleryRoute from "./components/Gallery/PhotoGallery/PhotoGalleryRoute.jsx";
import PhotoGalleryDetailRoute from "./components/Gallery/PhotoGalleryDetails/PhotoGalleryDetailRoute.jsx";
import AchieverGalleryRoute from "./components/Gallery/AchieverGallery/AchieverGalleryRoute.jsx";
import AchieverGalleryDetailRoute from "./components/Gallery/AchieverGalleryDetails/AchieverGalleryDetailRoute.jsx";
import VideoGalleryRoute from "./components/Gallery/VideoGallery/VideoGalleryRoute.jsx";
import VideoGalleryDetailRoute from "./components/Gallery/VideoGalleryDetail/VideoGalleryDetailRoute.jsx";

// Career Routes
import CareerRoute from "./components/Career/CareerRoute/CareerRoute.jsx";
import CareerApplyRoute from "./components/Career/CareerApply/CareerApplyRoute.jsx";

// Apex Body Routes
import ApexBodyRoute from "./components/Apex Body/ApexBodyRoute.jsx";

// Featured News Routes
import FeaturedNewsEventsRoute from "./components/FeaturedNewsEvents/FeaturedNewsEventsRoute.jsx";
import FeaturedNewsEventsDetailRoute from "./components/FeaturedNewsEvents/FeaturedNewsEventsDetailRoute.jsx";

// Activity Center Route
import ActivityCenterRoute from "./components/ActivityCenter/ActivityCenterRoute.jsx";

function App() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  useEffect(() => {
    AOS.refresh(); 
  }, [location]);

  // const HeaderFooter = () => {
  //   return (
  //     <>
  //       <Header />
  //       <Outlet />
  //       <Footer />
  //     </>
  //   );
  // };
  return (
    <>
      <ScrollTop />
      <SeoFallback />
      {/* <AnnouncementPopup /> */}
      <Routes>
        {/* <Route path="/" element={<HeaderFooter />}> */}
         <Route path="/" element={<Layout />}> 
          {/* <Route path="/events/:slug" element={<DynamicHtmlPage />} />
          <Route path="/announcement/:slug" element={<DynamicHtmlPage />} /> */}
          <Route path="*" element={<NotFound />} />
          <Route index element={<HomeRoute />} />

          {/* About Menu Routes */}
          <Route path="/leadership-governance" element={<LeadershipGovernanceRoute />} />
          <Route path="/campus-facilities" element={<CampusFacilitiesRoute />} />
          <Route path="/mandatory-disclosure" element={<MandatoryDisclosureRoute />} />
          <Route path="/school-at-glance" element={<SchoolGlanceRoute />} />
          <Route path="/vision-mission" element={<VisionMissionRoute />} />
          <Route path="/message-from-president" element={<MessageFromPresidentRoute />} />
          <Route path="/our-philosophy-care" element={<OurPhilosophyCareNewRoute />} />
          <Route path="/faculty" element={<FacultyNewRoute />} />
          <Route path="/school-history-legacy" element={<SchoolHistoryNewRoute />} />
          <Route path="/accreditation-affiliations" element={<AccreditationAffiliationsNewRoute />} />

          {/* Academics Menu Routes */}
          <Route path="/academic-support-guidance" element={<AcademicSupportRoute />} />
          {/* <Route path="/academic-calendar" element={<AcademicCalendarRoute />} />  */}
          <Route path="/our-school" element={<OurSchoolRoute />} />
          <Route path="/academic-calendar" element={<AcademicCalendarNewRoute />} />
          {/* <Route path="/academic-calendar-new-1" element={<AcademicCalendarNew_1Route />} /> */}
          <Route path="/board-results" element={<BoardResultsNewRoute />} />
          <Route path="/assessment-policy" element={<AssessmentPolicyNewRoute />} />
          <Route path="/college-career-counseling" element={<CollegeCareerCounselingNewRoute />} />
          <Route path="/teaching-learning-approach" element={<TeachingLearningApproachNewRoute />} />
          <Route path="/curriculum-overview" element={<CurriculumOverviewNewRoute />} />
          
          {/* Boarding Life Menu Routes */}
          <Route path="/life-bbps-solan" element={<LifeBBPSsolanRoute />} />
          <Route path="/daily-schedule" element={<DailyScheduleRoute />} />
          <Route path="/dining-nutrition" element={<DiningNutritionRoute />} />
          <Route path="/prefect-council" element={<PrefectCouncilRoute />} />
          <Route path="/health-safety" element={<HealthSafetyRoute />} />
          <Route path="/dormitories" element={<DormitoriesRoute />} />
          <Route path="/our-house" element={<OurHouseRoute />} />
        
          {/* Testimonials Routes */}
          <Route path="/testimonials" element={<TestimonialsRoute />} />

          {/* Celebrated Alumni Routes */}
          <Route path="/celebrated-alumni" element={<CelebratedAlumniRoute />} />

          {/* Admissions Menu Routes */}
          <Route path="/why-choose-bbps-dwarka" element={<WhyChooseRoute />} />
          <Route path="/faqs" element={<FaqRoute />} />
          <Route path="/fee-structure" element={<FeeStructureRoute />} />
          <Route path="/apply-online" element={<BalVatikaAdmissions />} />
          <Route path="/visit-our-campus" element={<VisitOurCampusRoute />} />
          <Route path="/entrance-requirements" element={<EntranceRequirementsRoute />} />
          <Route path="/scholarships-financial-aid" element={<ScholarshipsFinancialAidRoute />} />
          <Route path="/admissions" element={<AdissionsNewRoute />} />
          <Route path="/transfer-certificate" element={<TransferCertificateRoute />} />
          {/* <Route path="/admissions" element={<BalVatikaAdmissions />} /> */}

          {/* Awards Routes */}
          <Route path="/awards" element={<AwardsRoute />} />
          <Route path="/awards-detail/:slug" element={<AwardsDetailRoute />} />

          {/* Beyond Academics Menu Routes */}
          <Route path="/beyond-academics" element={<BeyondAcademicsRoute />} /> 
          <Route path="/outward-bound" element={<OutwardBoundRoute />} />
          <Route path="/sports-overview" element={<SportsOverviewNewRoute />} />
          <Route path="/co-curricular-activities" element={<CoCurricularNewRoute />} />
          <Route path="/achievers" element={<AchieversRoute />} />
          <Route path="/circular" element={<CircularRoute />} />
          {/* <Route path="/publications" element={<PublicationsRoute />} />
          <Route path="/workshops" element={<WorkshopsRoute />} />
          <Route path="/webinars" element={<WebinarsRoute />} /> */}

          {/* Contact us Menu Routes */}
          <Route path="/contact-details" element={<ContactDetailsRoute />} />
          <Route path="/parent-login" element={<ParentEngagementRoute />} />
          <Route path="/enquiry-form" element={<EnquiryFormRoute />} />
          
          {/* Photo Gallery Menu Routes */}
          <Route path="/photo-gallery" element={<PhotoGalleryRoute />} />
          <Route path="/photo-gallery/:slug" element={<PhotoGalleryDetailRoute />} />
          <Route path="/achiever-gallery" element={<AchieverGalleryRoute />} />
          <Route path="/achiever-gallery/:slug" element={<AchieverGalleryDetailRoute />} />  
        
          <Route path="/video-gallery" element={<VideoGalleryRoute />} />
          <Route path="/video-gallery/:slug" element={<VideoGalleryDetailRoute />} />

          {/* Career Routes  */}
          <Route path="/career" element={<CareerRoute />} />
          <Route path="/career/career-detail" element={<CareerApplyRoute />} />

          {/* Apex Body Routes */}
          <Route path="/apex-body" element={<ApexBodyRoute />} />

          {/* Featured News Routes */}
          <Route path="/featured-news-events" element={<FeaturedNewsEventsRoute />} />
          <Route path="/featured-news-events/:slug" element={<FeaturedNewsEventsDetailRoute />} />

          {/* Activity Center Routes */}
          <Route path="/activity-center" element={<ActivityCenterRoute />} /> 

        </Route>
      </Routes>
    </>
  );
}

export default App;
