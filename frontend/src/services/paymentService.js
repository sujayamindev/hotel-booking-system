import axios from 'axios';

const API_URL = 'http://localhost:8080/api/payment-service';

export const getAllPayments = async () => {
  const response = await axios.get(`${API_URL}/payments`);
  return response.data;
};

export const createPayment = async (payment) => {
  const response = await axios.post(`${API_URL}/payments`, payment);
  return response.data;
};

export const updatePayment = async (id, payment) => {
  const response = await axios.put(`${API_URL}/payments/${id}`, payment);
  return response.data;
};

export const deletePayment = async (id) => {
  const response = await axios.delete(`${API_URL}/payments/${id}`);
  return response.data;
};
