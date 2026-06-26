import api from "./axios";

export const login = async (data) => {
    const respone = await api.post("/login", data);
    return respone.data;
};

export const logout = async () => {
    const respone = await api.post("/logout");
    return respone.data
};