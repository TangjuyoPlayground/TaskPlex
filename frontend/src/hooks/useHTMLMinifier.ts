import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useHTMLMinifier = () =>
  useMutation({
    mutationFn: ({ html }: { html: string }) => ApiService.minifyHTML(html),
  });
