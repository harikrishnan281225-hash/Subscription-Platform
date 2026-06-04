import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const subscribeUser = async (userId, plan) => {
    try {
        const response = await axios.post(`${API_URL}/subscribe`, {
            userId: userId,
            plan: plan
        });
        return response.data;
    } catch (error) {
        console.error("Connection error:", error);
        throw error;
    }
};