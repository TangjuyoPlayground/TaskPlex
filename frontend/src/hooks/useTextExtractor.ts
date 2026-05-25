import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useKeywordExtractor = () =>
  useMutation({
    mutationFn: ({ text }: { text: string }) => ApiService.extractKeywords(text),
  });

export const useEmailExtractor = () =>
  useMutation({
    mutationFn: ({ text }: { text: string }) => ApiService.extractEmails(text),
  });

export const useURLExtractor = () =>
  useMutation({
    mutationFn: ({ text }: { text: string }) => ApiService.extractURLs(text),
  });
