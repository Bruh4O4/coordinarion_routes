import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { RequestType } from '../types/interface';
import { MOCK_DICTIONARIES } from '../mocks/mockData';
import { useRequests } from '../context/RequestsContext/useRequests'; // Уточни путь к useRequests, если он в другой папке

export const useVacations = (type: RequestType) => {
  const navigate = useNavigate();
  const { requests, isLoading } = useRequests();

  const [department, setDepartment] = useState('');
  const [position, setPosition] = useState('');
  const [search, setSearch] = useState('');

  const filteredRequests = useMemo(() => {
    return requests
      .filter((req) => {
        if (req.type !== type) return false;
        if (req.status === 'approved') return false;
        if (department && req.employee.department !== department) return false;
        if (position && req.employee.position !== position) return false;
        if (search && !req.employee.fullName.toLowerCase().includes(search.toLowerCase())) {
          return false;
        }
        return true;
      })
      .sort((a, b) => (a.status === 'in_approval' ? -1 : b.status === 'in_approval' ? 1 : 0));
  }, [requests, type, department, position, search]);

  const handleSelectRequest = (id: string) => {
    navigate(`/employer/application/${id}`);
  };

  return {
    filteredRequests,
    dictionaries: MOCK_DICTIONARIES,
    isLoading,
    department,
    setDepartment,
    position,
    setPosition,
    search,
    setSearch,
    handleSelectRequest,
  };
};
