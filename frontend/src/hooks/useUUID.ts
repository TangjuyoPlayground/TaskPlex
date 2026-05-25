import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';
import type { UUIDGenerateRequest } from '../types/api';

export const useGenerateUUIDs = () =>
  useMutation({
    mutationFn: (payload: UUIDGenerateRequest) => ApiService.generateUUIDs(payload),
  });
