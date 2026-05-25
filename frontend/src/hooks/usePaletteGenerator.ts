import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';
import type { PaletteScheme } from '../types/api';

export const usePaletteGenerator = () =>
  useMutation({
    mutationFn: ({
      baseColor,
      scheme,
      count,
    }: {
      baseColor: string;
      scheme: PaletteScheme;
      count: number;
    }) => ApiService.generatePalette(baseColor, scheme, count),
  });
