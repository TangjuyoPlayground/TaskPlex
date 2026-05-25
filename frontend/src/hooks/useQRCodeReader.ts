import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useQRCodeReader = () =>
  useMutation({ mutationFn: (file: File) => ApiService.readQRCode(file) });
