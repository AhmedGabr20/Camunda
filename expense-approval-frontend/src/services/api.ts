import axios from 'axios';
import { getAuth, getCredentials } from './auth';

export const api = axios.create({
  baseURL: 'http://localhost:8080'
});

api.interceptors.request.use((config) => {
  const auth = getAuth();
  if (auth) {
    const credentials = getCredentials(auth.role);
    const token = btoa(`${credentials.username}:${credentials.password}`);
    config.headers.Authorization = `Basic ${token}`;
  }
  return config;
});
