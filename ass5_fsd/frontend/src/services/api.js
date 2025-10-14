import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const postsAPI = {
  // Get all posts
  getAllPosts: () => api.get('/posts'),
  
  // Get a single post by ID
  getPost: (id) => api.get(`/posts/${id}`),
  
  // Create a new post
  createPost: (postData) => api.post('/posts', postData),
  
  // Update a post
  updatePost: (id, postData) => api.put(`/posts/${id}`, postData),
  
  // Delete a post
  deletePost: (id) => api.delete(`/posts/${id}`),
};

export default api;
