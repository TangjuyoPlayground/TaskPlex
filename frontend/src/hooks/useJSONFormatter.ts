import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useJSONFormatter = () =>
  useMutation({
    mutationFn: ({ json, indentSize }: { json: string; indentSize?: number }) =>
      ApiService.formatJSON(json, indentSize),
  });
