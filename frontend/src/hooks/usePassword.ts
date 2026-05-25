import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';
import type { PasswordCheckRequest, PasswordGenerateRequest } from '../types/api';

export const useGeneratePassword = () =>
  useMutation({
    mutationFn: (payload: PasswordGenerateRequest) => ApiService.generatePassword(payload),
  });

export const useCheckPassword = () =>
  useMutation({
    mutationFn: (payload: PasswordCheckRequest) => ApiService.checkPassword(payload),
  });
