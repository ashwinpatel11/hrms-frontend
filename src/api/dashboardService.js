import api from "./api";

export const getEmployeeCount = () => {
    return api.get("/user/getCount");
};