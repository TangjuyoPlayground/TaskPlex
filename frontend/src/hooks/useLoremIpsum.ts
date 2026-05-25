import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useLoremIpsum = () =>
  useMutation({
    mutationFn: ({
      type,
      count,
      startWithLorem,
    }: {
      type: 'paragraphs' | 'words' | 'sentences';
      count: number;
      startWithLorem?: boolean;
    }) => ApiService.generateLoremIpsum(type, count, startWithLorem),
  });
