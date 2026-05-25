import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useCodeMinifier = () =>
  useMutation({
    mutationFn: ({ code, language }: { code: string; language?: string }) =>
      ApiService.minifyCode(code, language ?? 'auto'),
  });
