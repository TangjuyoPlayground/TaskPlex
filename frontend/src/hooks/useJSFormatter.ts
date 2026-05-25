import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useJSFormatter = () =>
  useMutation({
    mutationFn: ({
      javascript,
      indentSize,
      indentChar,
      wrapLineLength,
    }: {
      javascript: string;
      indentSize?: number;
      indentChar?: string;
      wrapLineLength?: number;
    }) => ApiService.formatJS(javascript, indentSize, indentChar, wrapLineLength),
  });
