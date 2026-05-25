import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useFormatText = () =>
  useMutation({
    mutationFn: ({ text }: { text: string }) => ApiService.formatText(text),
  });
