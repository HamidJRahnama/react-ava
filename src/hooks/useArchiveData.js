import { useState, useEffect } from 'react';
import { getRequests } from '../api/api';

const useArchiveData = () => {
  const [dataa, setDataa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const requestsData = await getRequests();
      setDataa(requestsData.results || requestsData);
    } catch (err) {
      setError(err);
      console.error("Failed to fetch archive data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 👇 نکته مهم: تابع refresh را برگردان
  return { dataa, loading, error, refresh: fetchData };
};

export default useArchiveData;
