import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useCSVToJSON = () =>
  useMutation({ mutationFn: (file: File) => ApiService.csvToJSON(file) });

export const useJSONToCSV = () =>
  useMutation({ mutationFn: (file: File) => ApiService.jsonToCSV(file) });
