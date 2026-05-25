import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useJSONValidator = () =>
  useMutation({
    mutationFn: ({ json }: { json: string }) => ApiService.validateJSON(json),
  });
