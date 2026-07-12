import axios from 'axios';

export const base_url = 'http://localhost:8080';

const http = axios.create({
  baseURL: base_url,
  withCredentials: true,
});

http.interceptors.request.use((config) => {

    const accessToken = localStorage.getItem("accessToken");

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;

});

let isRefreshing = false;

http.interceptors.response.use(

    response => response,

    async error => {

        const originalRequest = error.config;
        console.log("Error Response:", error.response);
        console.log("Original Request:", originalRequest);
        console.log("Error Status:", error);

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            if (!isRefreshing) {

                isRefreshing = true;

                try {

                    const response = await http.post(

                        "http://localhost:8080/api/auth/refresh",

                        {},

                        {
                            withCredentials: true
                        }

                    );

                    const newAccessToken =
                        response.data.accessToken;

                    localStorage.setItem(
                        "accessToken",
                        newAccessToken
                    );

                    isRefreshing = false;

                    originalRequest.headers.Authorization =
                        `Bearer ${newAccessToken}`;

                    return http(originalRequest);

                } catch (refreshError) {

                    localStorage.removeItem("accessToken");

                    window.location.href = "/login";

                    return Promise.reject(refreshError);

                }

            }

        }

        return Promise.reject(error);

    }

);


export default http;