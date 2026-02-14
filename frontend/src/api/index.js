import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const api = axios.create({
  baseURL: API,
  timeout: 10000,
});

export const getProfile = async () => {
  const res = await api.get('/profile');
  return res.data;
};

export const getProjects = async () => {
  const res = await api.get('/projects');
  return res.data;
};

export const getSkills = async () => {
  const res = await api.get('/skills');
  return res.data;
};

export const getTestimonials = async () => {
  const res = await api.get('/testimonials');
  return res.data;
};

export const getServices = async () => {
  const res = await api.get('/services');
  return res.data;
};

export const submitContact = async (data) => {
  const res = await api.post('/contact', data);
  return res.data;
};
