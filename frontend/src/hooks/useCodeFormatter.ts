import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useCodeFormatter = () =>
  useMutation({
    mutationFn: ({
      code,
      language,
      indentSize,
      indentChar,
      wrapLineLength,
    }: {
      code: string;
      language?: string;
      indentSize?: number;
      indentChar?: string;
      wrapLineLength?: number;
    }) => ApiService.formatCode(code, language, indentSize, indentChar, wrapLineLength),
  });
