import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useXMLFormatter = () =>
  useMutation({
    mutationFn: ({ xml, indentSize }: { xml: string; indentSize?: number }) =>
      ApiService.formatXML(xml, indentSize),
  });
