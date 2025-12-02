import axios from 'axios';
import { API_CONFIG } from '../config/api';

export const getAllPayments = async () => {
  const response = await axios.get(`${API_CONFIG.PAYMENT_SERVICE}/payments`);
  return response.data;
};

export const createPayment = async (payment) => {
  const response = await axios.post(`${API_CONFIG.PAYMENT_SERVICE}/payments`, payment);
  return response.data;
};

export const updatePayment = async (id, payment) => {
  const response = await axios.put(`${API_CONFIG.PAYMENT_SERVICE}/payments/${id}`, payment);
  return response.data;
};

export const deletePayment = async (id) => {
  const response = await axios.delete(`${API_CONFIG.PAYMENT_SERVICE}/payments/${id}`);
  return response.data;
};
