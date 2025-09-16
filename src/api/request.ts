import axios from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 响应拦截器处理
api.interceptors.response.use(
  response => {
    const res = response.data;
    if (res.code !== 200) {
      console.error('API Error:', res.msg);
      return Promise.reject(new Error(res.msg || 'Error'));
    }
    return res;  
  },
  error => {
    console.error('Network Error:', error.message);
    return Promise.reject(error);
  }
);

export default api;