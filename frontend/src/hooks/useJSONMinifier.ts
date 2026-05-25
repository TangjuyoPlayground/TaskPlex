import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useJSONMinifier = () =>
  useMutation({
    mutationFn: ({ json }: { json: string }) => ApiService.minifyJSON(json),
  });
