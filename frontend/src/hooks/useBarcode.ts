import { useMutation } from '@tanstack/react-query';
import { ApiService } from '../services/api';

export const useBarcode = () =>
  useMutation({
    mutationFn: ({
      data,
      barcodeType,
      width,
      height,
      addChecksum,
    }: {
      data: string;
      barcodeType?: 'ean13' | 'ean8' | 'upca' | 'upce' | 'code128' | 'code39' | 'isbn13' | 'isbn10';
      width?: number;
      height?: number;
      addChecksum?: boolean;
    }) => ApiService.generateBarcode(data, barcodeType, width, height, addChecksum),
  });
