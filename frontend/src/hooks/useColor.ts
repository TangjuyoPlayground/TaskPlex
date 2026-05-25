import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useConvertColor = () =>
  useMutation({
    mutationFn: ({ color }: { color: string }) => ApiService.convertColor(color),
  });
