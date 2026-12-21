import { API_URL } from './constants';

// fetch rejects only on network failures, so HTTP error statuses are checked here
const checkResponse = (res) =>
  res.ok ? res.json() : Promise.reject(new Error(`Request failed: ${res.status}`));

// The API reports its own failures in the "success" field of the body
const checkSuccess = (data) =>
  data.success ? data : Promise.reject(new Error('Request failed: success is false'));

const request = (endpoint, options) =>
  fetch(`${API_URL}${endpoint}`, options).then(checkResponse).then(checkSuccess);

export const getIngredients = () => request('/ingredients').then(({ data }) => data);
