import { BaseUrl } from "./BaseUrl";
import commonApi from "./CommonApi";

export const addResume = async (reqBody) => {
  return await commonApi(`post`, `${BaseUrl}/resumedatas`, reqBody);
};

export const getResume = async () => {
  return await commonApi(`get`, `${BaseUrl}/resumedatas`, "");
};
export const deleteResume = async (id) => {
  return await commonApi(`delete`, `${BaseUrl}/resumedatas/${id}`, {});
};
export const editResume = async (id, reqBody) => {
  return await commonApi(`put`, `${BaseUrl}/resumedatas/${id}`, reqBody);
};
