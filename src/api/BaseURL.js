import axios from "axios";
import { getBaseUrl } from "../service/config/envConfig";



// base url for the servicess

const api = axios.create({
    baseURL : getBaseUrl(),
    headers : {
        "Content-Type": "application/json"
    },
})


// add the necessary details into the api, token is added! any other things? 

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})


export default api;
