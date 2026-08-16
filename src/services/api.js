import axios from 'axios';
import { products as mockProducts } from '../data/products';

const USE_MOCK = !import.meta.env.VITE_API_URL;

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('[API Error]', error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export async function getProducts(params = {}) {
  if (USE_MOCK) {
    let result = [...mockProducts];
    if (params.category && params.category !== 'All') {
      result = result.filter((p) => p.category === params.category);
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.algorithm.toLowerCase().includes(q)
      );
    }
    if (params.sort) {
      switch (params.sort) {
        case 'price-asc':
          result.sort((a, b) => (a.price || 0) - (b.price || 0));
          break;
        case 'price-desc':
          result.sort((a, b) => (b.price || 0) - (a.price || 0));
          break;
        case 'name-asc':
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
        default:
          break;
      }
    }
    return { data: result, total: result.length };
  }
  const response = await API.get('/api/products', { params });
  return response.data;
}

export async function getProductById(id) {
  if (USE_MOCK) {
    const product = mockProducts.find((p) => p.id === id || p.slug === id);
    if (!product) throw new Error('Product not found');
    return product;
  }
  const response = await API.get(`/api/products/${id}`);
  return response.data;
}

export async function getFeaturedProducts() {
  if (USE_MOCK) {
    return mockProducts.filter((p) => p.isFeatured);
  }
  const response = await API.get('/api/products/featured');
  return response.data;
}

export async function submitContactForm(formData) {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 1200));
    return { success: true, message: 'Message received. We will be in touch shortly.' };
  }
  const response = await API.post('/api/contact', formData);
  return response.data;
}

export async function submitEnquiry(productId, contactData) {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 800));
    return { success: true };
  }
  const response = await API.post('/api/enquiry', { productId, ...contactData });
  return response.data;
}

export default API;
