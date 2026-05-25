import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useXMLMinifier = () =>
  useMutation({
    mutationFn: ({ xml }: { xml: string }) => ApiService.minifyXML(xml),
  });
