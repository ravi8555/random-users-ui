import { useState, useEffect, useCallback } from 'react';

const API_URL = 'https://api.freeapi.app/api/v1/public/randomusers';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = useCallback(async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}?page=${page}&limit=12`);
      if (!response.ok) throw new Error('Failed to fetch users');
      const result = await response.json();
      
      if (result.statusCode === 200 && result.data) {
        setUsers(result.data.data || []);
        setTotalPages(result.data.totalPages || 1);
        setTotalUsers(result.data.totalItems || 0);
        setCurrentPage(result.data.page || page);
      } else {
        throw new Error(result.message || 'Invalid response');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage, fetchUsers]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setSelectedUser(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);
  const refreshCurrentPage = () => fetchUsers(currentPage);

  return {
    users,
    loading,
    error,
    currentPage,
    totalPages,
    totalUsers,
    selectedUser,
    setSelectedUser,
    goToPage,
    nextPage,
    prevPage,
    refreshCurrentPage,
  };
};