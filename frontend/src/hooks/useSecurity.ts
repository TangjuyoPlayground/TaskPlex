import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useEncryptFile = () =>
  useMutation({
    mutationFn: ({ file, password }: { file: File; password: string }) =>
      ApiService.encryptFile(file, password),
  });

export const useDecryptFile = () =>
  useMutation({
    mutationFn: ({ file, password }: { file: File; password: string }) =>
      ApiService.decryptFile(file, password),
  });
