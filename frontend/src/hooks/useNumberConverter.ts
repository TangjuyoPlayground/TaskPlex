import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

type NumberBase = 'binary' | 'decimal' | 'hexadecimal' | 'octal';

export const useNumberConverter = () =>
  useMutation({
    mutationFn: ({
      number,
      fromBase,
      toBase,
    }: {
      number: string;
      fromBase: NumberBase;
      toBase: NumberBase;
    }) => ApiService.convertNumber(number, fromBase, toBase),
  });
