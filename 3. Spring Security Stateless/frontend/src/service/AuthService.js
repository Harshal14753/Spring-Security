import http from '../config/AxiosHelper';

export const register = async (formData) => {
    try {
        console.log('Registering user with data:', formData);
        const response = await http.post('/api/auth/register', formData);
        return response.data;
    } catch (error) {
        console.error('Error registering:', error);
        throw error;
    }
};

export const login = async (formData) => {
    try {
        console.log('Logging in user with data:', formData);
        const response = await http.post('/api/auth/login', formData);
        return response.data;
    } catch (error) {
        console.error('Error logging in:', error);
        throw error;
    }
};

