import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useXMLValidator = () =>
  useMutation({
    mutationFn: ({ xml }: { xml: string }) => ApiService.validateXML(xml),
  });
