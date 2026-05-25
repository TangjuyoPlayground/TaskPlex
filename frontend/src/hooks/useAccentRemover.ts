import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useAccentRemover = () =>
  useMutation({
    mutationFn: ({ text }: { text: string }) => ApiService.removeAccents(text),
  });
