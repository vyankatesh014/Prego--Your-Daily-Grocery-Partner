const fallbackApiUrl = 'http://localhost:4000';

export const API_BASE_URL = (import.meta.env.VITE_BACKEND_URL || fallbackApiUrl).replace(/\/+$/, '');

export const axiosDefaults = {
	baseURL: API_BASE_URL,
	withCredentials: true,
	headers: {
		'Content-Type': 'application/json',
	},
};
