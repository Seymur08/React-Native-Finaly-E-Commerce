import axios from "axios";

import { getToken, clearToken, setToken, setRefreshToken } from "./store.js";

import { refreshToken } from "./auth.js";

import { storage } from "./store.js";

const api = axios.create({
    // baseURL: 'https://lvn-invoicer-api.runasp.net/api',
    baseURL: 'https://ilkinibadov.com/api/v1/',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
})

api.interceptors.request.use(
    (config) => {
        storage.set("loading", true);
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
)

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
}


api.interceptors.response.use(
    (response) => {
        setTimeout(() => {
            storage.set("loading", false);
        }, 2000);
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then(token => {
                    originalRequest.headers.Authorization = 'Bearer ' + token;
                    return api(originalRequest);
                }).catch(err => Promise.reject(err));
            }

            isRefreshing = true;

            try {
                const newToken = await refreshToken();
                setToken(newToken);
                processQueue(null, newToken);
                originalRequest.headers.Authorization = 'Bearer ' + newToken;
                return api(originalRequest);
            } catch (err) {
                processQueue(err, null);
                clearToken();
                return Promise.reject(err);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default api


// api.interceptors.response.use(
//     setTimeout(() => {
//         storage.set("loading", false)

//     }, 2000),
//     console.log('response .set("loading", true),'),

//     (response) => response,
//     async (error) => {
//         const originalRequest = error.config;

//         if (error.response?.status === 401 && !originalRequest._retry) {
//             originalRequest._retry = true;

//             console.log("refreshToken  if  1")
//             console.log("refreshToken  if  1")
//             console.log("refreshToken  if")
//             console.log("refreshToken  if")


//             if (isRefreshing) {
//                 return new Promise((resolve, reject) => {
//                     failedQueue.push({ resolve, reject });
//                 }).then(token => {
//                     originalRequest.headers.Authorization = 'Bearer ' + token;
//                     return api(originalRequest);
//                 }).catch(err => {
//                     return Promise.reject(err);
//                 });
//             }

//             isRefreshing = true;

//             try {
//                 const newToken = await refreshToken();
//                 console.log("refreshToken")
//                 console.log("refreshToken")
//                 console.log("refreshToken")
//                 setToken(newToken); // MMKV-də yeni tokeni saxla
//                 processQueue(null, newToken)
//                 originalRequest.headers.Authorization = 'Bearer ' + newToken;
//                 return api(originalRequest)
//             } catch (error) {
//                 processQueue(error, null);
//                 clearToken();
//                 return Promise.reject(error);
//             }
//             finally {
//                 isRefreshing = false;
//             }
//         }
//         return Promise.reject(error);
//     }
// )

//export default api