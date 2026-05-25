import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

type Mode = 'encode' | 'decode';

export const useBase64 = (mode: Mode = 'encode') =>
  useMutation({
    mutationFn: ({ text }: { text: string }) =>
      mode === 'encode' ? ApiService.encodeBase64(text) : ApiService.decodeBase64(text),
  });
