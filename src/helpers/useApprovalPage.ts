import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { DecisionAction } from '../types/interface';
import { useRequests } from '../context/RequestsContext/useRequests'; // Уточни путь к useRequests, если он в другой папке

export type ImportanceLevel = 'low' | 'medium' | 'high';

const getImportanceLevel = (percent?: number): ImportanceLevel => {
  if (percent === undefined || percent <= 33) return 'low';
  if (percent >= 67) return 'high';
  return 'medium';
};

export const useApprovalPage = () => {
  
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getRequestById, updateDecision, isLoading } = useRequests();

  const request = getRequestById(id) || null;

  // Храним отредактированный пользователем комментарий; если не трогали — берём из request
  const [draftComment, setDraftComment] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const comment = draftComment !== null ? draftComment : (request?.comment || '');
  const setComment = (value: string) => setDraftComment(value);

  const goBackToList = () => {
    const targetPath = request?.type === 'trip' ? '/employer/business-trips' : '/employer/vacations';
    navigate(targetPath);
  };

  const handleDecision = async (decision: DecisionAction) => {
    if (!request) return;
    setIsSubmitting(true);
    try {
      await updateDecision(request.id, decision, comment);
      goBackToList();
    } catch {
      alert('Ошибка при отправке решения');
    } finally {
      setIsSubmitting(false);
    }
  };

  const importanceLevel = getImportanceLevel(request?.analytics?.importancePercent);

  return {
    request,
    comment,
    setComment,
    isLoading,
    isSubmitting,
    importanceLevel,
    goBackToList,
    handleDecision,
  };
};

