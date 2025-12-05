import { API_CONFIG, createAuthenticatedApi } from '../config/api';

// Create authenticated API instance for payment operations
const api = createAuthenticatedApi(API_CONFIG.PAYMENT_SERVICE);

export const getAllPayments = async () => {
  const response = await api.get('/payments');
  return response.data;
};

export const createPayment = async (payment) => {
  const response = await api.post('/payments', payment);
  return response.data;
};

export const updatePayment = async (id, payment) => {
  const response = await api.put(`/payments/${id}`, payment);
  return response.data;
};

export const deletePayment = async (id) => {
  const response = await api.delete(`/payments/${id}`);
  return response.data;
};
