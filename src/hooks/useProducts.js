import { useState, useEffect, useCallback } from 'react';
import { getProducts } from '../services/api';

export function useProducts(initialParams = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  const [params, setParams] = useState({
    category: 'All',
    search: '',
    sort: 'default',
    ...initialParams,
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getProducts(params);
      setProducts(result.data);
      setTotal(result.total);
    } catch (err) {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateParams = useCallback((newParams) => {
    setParams((prev) => ({ ...prev, ...newParams }));
  }, []);

  const setCategory = useCallback((category) => updateParams({ category }), [updateParams]);
  const setSearch = useCallback((search) => updateParams({ search }), [updateParams]);
  const setSort = useCallback((sort) => updateParams({ sort }), [updateParams]);
  const reset = useCallback(() => setParams({ category: 'All', search: '', sort: 'default' }), []);

  return {
    products,
    loading,
    error,
    total,
    params,
    setCategory,
    setSearch,
    setSort,
    reset,
    refetch: fetchProducts,
  };
}
