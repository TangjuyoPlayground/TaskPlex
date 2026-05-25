import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const usePyValidator = () =>
  useMutation({
    mutationFn: ({ python }: { python: string }) => ApiService.validatePython(python),
  });
