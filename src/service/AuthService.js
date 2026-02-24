import api from "../api/BaseURL";
import { getBaseUrl } from "./config/envConfig";


const url = getBaseUrl();

export const signUp = async(data) => {
    const response = await api.post('/signUp',data);
    return response;
}

export const login = async(data) => {
    const response  = await api.post('/login',data);
    return response;
}

export const getProfile = async(data) => {
    const response = await api.get('profile',data);
    return response;
}

export const updateProfile = async(data) => {
    const response = await api.post('/updateProfile',data);
    return response;
}

// export const logout = async(data) => {
//     const response = await api.get(url+'/logout',data);
//     return response;
// }