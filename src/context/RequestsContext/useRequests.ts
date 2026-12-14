import { createContext, useContext } from 'react';
import type { RequestWithAnalytics } from '../../types/interface';

export interface UpdateRequestPayload {
  dateFrom: string;
  dateTo: string;
  reason: string;
  dailyAllowance?: number;
  destination?: string;
}

export interface RequestsContextType {
  requests: RequestWithAnalytics[];
  isLoading: boolean;
  error: string | null;
  getRequestById: (id: string | undefined) => RequestWithAnalytics | undefined;
  addRequest: (newReq: RequestWithAnalytics) => Promise<void>;
  updateDecision: (
    id: string,
    status: RequestWithAnalytics['status'],
    comment: string
  ) => Promise<void>;
  updateContent: (id: string, payload: UpdateRequestPayload) => Promise<void>;
  refreshRequests: () => Promise<void>;
}

export const RequestsContext = createContext<RequestsContextType | null>(null);

export function useRequests() {
  const context = useContext(RequestsContext);
  if (!context) {
    throw new Error('useRequests должен использоваться внутри RequestsProvider');
  }
  return context;
}