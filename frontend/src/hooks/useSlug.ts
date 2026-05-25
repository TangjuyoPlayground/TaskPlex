import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useSlug = () =>
  useMutation({
    mutationFn: ({ text }: { text: string }) => ApiService.generateSlug(text),
  });
