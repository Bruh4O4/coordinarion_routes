import { useState, useEffect, useCallback, type ReactNode } from 'react';
import type { RequestWithAnalytics } from '../../types/interface';
import {
  getMockRequests,
  addMockRequest,
  updateMockRequestDecision,
  updateMockRequestContent,
} from '../../api/mockApi';
import { RequestsContext, type UpdateRequestPayload } from './useRequests';

export function RequestsProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<RequestWithAnalytics[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Первичная загрузка без синхронного setIsLoading(true) в начале эффекта
  useEffect(() => {
    let isMounted = true;

    const loadInitialData = async () => {
      try {
        const data = await getMockRequests();
        if (isMounted) {
          setRequests(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError('Не удалось загрузить список заявок');
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Ручное обновление списка (например, по кнопке или после редактирования)
  const refreshRequests = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getMockRequests();
      setRequests(data);
    } catch (err) {
      setError('Не удалось загрузить список заявок');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getRequestById = useCallback(
    (id: string | undefined) => {
      if (!id) return undefined;
      return requests.find((req) => req.id === id);
    },
    [requests]
  );

  const addRequest = async (newReq: RequestWithAnalytics) => {
    try {
      await addMockRequest(newReq);
      setRequests((prev) => [newReq, ...prev]);
    } catch (err) {
      setError('Ошибка при создании заявки');
      throw err;
    }
  };

  const updateDecision = async (
    id: string,
    status: RequestWithAnalytics['status'],
    comment: string
  ) => {
    try {
      await updateMockRequestDecision(id, status, comment);
      setRequests((prev) =>
        prev.map((req) =>
          req.id === id ? { ...req, status, comment: comment || null } : req
        )
      );
    } catch (err) {
      setError('Ошибка при обновлении статуса заявки');
      throw err;
    }
  };

  const updateContent = async (id: string, payload: UpdateRequestPayload) => {
    try {
      await updateMockRequestContent(id, payload);
      await refreshRequests();
    } catch (err) {
      setError('Ошибка при редактировании заявки');
      throw err;
    }
  };

  return (
    <RequestsContext.Provider
      value={{
        requests,
        isLoading,
        error,
        getRequestById,
        addRequest,
        updateDecision,
        updateContent,
        refreshRequests,
      }}
    >
      {children}
    </RequestsContext.Provider>
  );
}