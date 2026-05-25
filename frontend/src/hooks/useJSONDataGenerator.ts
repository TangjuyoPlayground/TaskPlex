import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useJSONDataGenerator = () =>
  useMutation({
    mutationFn: ({ template, iterations }: { template: string; iterations: number }) =>
      ApiService.generateJSONData(template, iterations),
  });
