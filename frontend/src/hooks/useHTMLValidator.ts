import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useHTMLValidator = () =>
  useMutation({
    mutationFn: ({ html }: { html: string }) => ApiService.validateHTML(html),
  });
