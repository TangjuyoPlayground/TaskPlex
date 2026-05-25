import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';
import type { GradientType } from '../types/api';

export const useGradientGenerator = () =>
  useMutation({
    mutationFn: ({
      colors,
      type,
      width,
      height,
      angle,
      stops,
    }: {
      colors: string[];
      type: GradientType;
      width: number;
      height: number;
      angle: number;
      stops?: number[];
    }) => ApiService.generateGradient(colors, type, width, height, angle, stops),
  });
