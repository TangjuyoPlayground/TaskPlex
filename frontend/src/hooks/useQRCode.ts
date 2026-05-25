import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useQRCode = () =>
  useMutation({
    mutationFn: ({
      data,
      size,
      border,
      errorCorrection,
    }: {
      data: string;
      size?: number;
      border?: number;
      errorCorrection?: string;
    }) => ApiService.generateQRCode(data, size, border, errorCorrection),
  });
