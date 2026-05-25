import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';
import type { CaseType } from '../types/api';

export const useCaseConverter = () =>
  useMutation({
    mutationFn: ({ text, caseType }: { text: string; caseType: CaseType }) =>
      ApiService.convertCase(text, caseType),
  });
