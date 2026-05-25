import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useJSMinifier = () =>
  useMutation({
    mutationFn: ({ javascript }: { javascript: string }) =>
      ApiService.minifyJS(javascript),
  });
