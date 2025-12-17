import axios from 'axios';
import * as signalR from '@microsoft/signalr';

const BASE_URL = 'http://localhost:5209'; // Using HTTP for easier local development
const API_URL = `${BASE_URL}/api`;

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getProducts = () => apiClient.get('/products');
export const getOrders = () => apiClient.get('/orders');
export const createOrder = (orderData) => apiClient.post('/orders', orderData);

export const createSignalRConnection = () => {
    return new signalR.HubConnectionBuilder()
        .withUrl(`${BASE_URL}/orderHub`)
        .withAutomaticReconnect()
        .build();
};

export default apiClient;
