import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useHTMLFormatter = () =>
  useMutation({
    mutationFn: ({
      html,
      indentSize,
      indentChar,
    }: {
      html: string;
      indentSize?: number;
      indentChar?: string;
    }) => ApiService.formatHTML(html, indentSize, indentChar),
  });
