import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useCSSMinifier = () =>
  useMutation({
    mutationFn: ({ css }: { css: string }) => ApiService.minifyCSS(css),
  });
