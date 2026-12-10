// Layout.jsx (or just define it in App.jsx but outside the App function)
import { Outlet } from "react-router-dom";
import Header from "./components/Common/header/header.jsx";
import Footer from "./components/Common/footer/footer.jsx";

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;