import { http } from "../config/AxiosHelper";

export const login = async (userData) => {
    try {
        const response = await http.post('/api/auth/login', userData);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const register = async (userData) => {
    try {
        const response = await http.post('/api/auth/register', userData);
        console.log("Response Data : ", response.data);
        return response.data;
    } catch (error) {
        console.error("Error during registration:", error);
        throw error;
    }
}