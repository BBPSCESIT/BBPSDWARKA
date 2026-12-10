import axiosService from "./AxiosConfig";

export const getTopMenuData = () => {
  return axiosService.get("system/menu/top-menu/linkset");
};
export const getMenuData = () => {
  return axiosService.get("system/menu/header-menu/linkset");
};
export const getHomeData = (data) => {
  return axiosService.get(data);
};

export const getAllData = (data) => {
  return axiosService.get(data);
};

/* ============================
   GET CSRF TOKEN (Drupal)
============================ */
// export const getCsrfToken = async () => {
//   const res = await fetch(
//     `${axiosService}session/token`,
//     {
//       credentials: "include",
//     }
//   );
//   return res.text();
// };

export const getCsrfToken = async () => {
  const res = await axiosService.get("session/token", {
    withCredentials: true,
  });

  return res.data;
};

export const getContactheaderfooterData = () => {
  return axiosService.get("connect-details");
};
export const getallLogoData = () => {
  return axiosService.get("logo");
};