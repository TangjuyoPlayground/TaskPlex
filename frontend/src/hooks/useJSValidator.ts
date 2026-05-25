import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useJSValidator = () =>
  useMutation({
    mutationFn: ({ javascript }: { javascript: string }) =>
      ApiService.validateJavaScript(javascript),
  });
