import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useEncodeURL = () =>
  useMutation({ mutationFn: (text: string) => ApiService.encodeURL(text) });

export const useDecodeURL = () =>
  useMutation({ mutationFn: (text: string) => ApiService.decodeURL(text) });
