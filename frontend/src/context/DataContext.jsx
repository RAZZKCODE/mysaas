import { useCallback, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from './auth-context';
import { DataContext } from './data-context';

const API_URL = import.meta.env.VITE_API_URL || '';

export const DataProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEntries = useCallback(async () => {
    if (!user) {
      setEntries([]);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/api/entries`);
      setEntries(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void Promise.resolve().then(fetchEntries);
  }, [fetchEntries]);

  const addEntry = async (entry) => {
    const res = await axios.post(`${API_URL}/api/entries`, entry);
    setEntries((currentEntries) => [res.data, ...currentEntries]);
  };

  const updateEntry = async (id, updatedEntry) => {
    const res = await axios.put(`${API_URL}/api/entries/${id}`, updatedEntry);
    setEntries((currentEntries) => currentEntries.map(e => e.id === id ? res.data : e));
  };

  const deleteEntry = async (id) => {
    await axios.delete(`${API_URL}/api/entries/${id}`);
    setEntries((currentEntries) => currentEntries.filter(e => e.id !== id));
  };

  return (
    <DataContext.Provider value={{ entries, loading, fetchEntries, addEntry, updateEntry, deleteEntry }}>
      {children}
    </DataContext.Provider>
  );
};

export { DataContext };
