import axios from 'axios';


const BASE_URL = 'http://192.168.0.104:5000/senior';
// Change to your backend IP


const api = axios.create({
baseURL: BASE_URL,
timeout: 10000
});


export const withUserHeaders = (userId) => {
return userId ? { headers: { 'x-user-id': userId } } : {};
};


export default api;
