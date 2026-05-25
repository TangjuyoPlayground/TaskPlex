import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useRegex = () =>
  useMutation({
    mutationFn: ({
      pattern,
      text,
      flags,
    }: {
      pattern: string;
      text: string;
      flags: string;
    }) => ApiService.testRegex(pattern, text, flags),
  });
