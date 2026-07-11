import axios from 'axios';

export const base_url = 'http://localhost:8080';

const http = axios.create({
  baseURL: base_url
});

export default http;