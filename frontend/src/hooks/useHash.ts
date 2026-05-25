import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

type Algorithm = 'md5' | 'sha1' | 'sha256' | 'sha512';

export const useHash = () =>
  useMutation({
    mutationFn: ({
      text,
      algorithm = 'sha256',
      uppercase = false,
      salt,
    }: {
      text: string;
      algorithm?: Algorithm;
      uppercase?: boolean;
      salt?: string;
    }) => ApiService.generateHash(text, algorithm, uppercase, salt),
  });

export const useHashFile = () =>
  useMutation({
    mutationFn: ({
      file,
      algorithm = 'sha256',
      uppercase = false,
    }: {
      file: File;
      algorithm?: Algorithm;
      uppercase?: boolean;
    }) => ApiService.hashFile(file, algorithm, uppercase),
  });
