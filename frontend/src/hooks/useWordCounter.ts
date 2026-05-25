import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useWordCounter = () =>
  useMutation({
    mutationFn: ({ text }: { text: string }) => ApiService.countWords(text),
  });
