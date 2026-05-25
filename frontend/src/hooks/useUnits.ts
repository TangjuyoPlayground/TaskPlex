import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useConvertUnits = () =>
  useMutation({
    mutationFn: ({
      value,
      fromUnit,
      toUnit,
    }: {
      value: number;
      fromUnit: string;
      toUnit: string;
    }) => ApiService.convertUnits(value, fromUnit, toUnit),
  });
