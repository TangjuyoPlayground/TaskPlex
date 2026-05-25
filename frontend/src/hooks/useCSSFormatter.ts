import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useCSSFormatter = () =>
  useMutation({
    mutationFn: ({
      css,
      indentSize,
      indentChar,
    }: {
      css: string;
      indentSize?: number;
      indentChar?: string;
    }) => ApiService.formatCSS(css, indentSize, indentChar),
  });
