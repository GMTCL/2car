import axios from './axios';

export const getAllPackages = () => {
  return axios.get('/package');
};

export const createPackage = (data) => {
  return axios.post('/package/create', data);
};

export const updatePackage = (id, data) => {
  return axios.patch(`/package/${id}`, data);
};

export const deletePackage = (id) => {
  return axios.delete(`/package/${id}`);
};
