import axios, { AxiosError } from 'axios';
import type {
  VideoProcessingResponse,
  PDFProcessingResponse,
  ImageProcessingResponse,
  AudioProcessingResponse,
  AudioMetadataResponse,
  ColorExtractionResponse,
  ColorConversionResponse,
  VideoToGifOptions,
  VideoExtractAudioOptions,
  RegexResponse,
  UnitConversionResponse,
  QRCodeResponse,
  QRCodeReadResponse,
  NumberConversionResponse,
  JSONDataGeneratorResponse,
  CodeFormatterResponse,
  CSSMinifierResponse,
  JSMinifierResponse,
  JSONFormatterResponse,
  JSONMinifierResponse,
  XMLFormatterResponse,
  CodeMinifierResponse,
  HTMLFormatterResponse,
  HTMLValidationResponse,
  HTMLMinifierResponse,
  JSONValidationResponse,
  XMLValidationResponse,
  JSValidationResponse,
  PyValidationResponse,
  LoremIpsumResponse,
  WordCounterResponse,
  AccentRemoverResponse,
  CaseConverterResponse,
  CaseType,
  SlugResponse,
  KeywordExtractorResponse,
  EmailExtractorResponse,
  URLExtractorResponse,
  CSSFormatterResponse,
  JSFormatterResponse,
  XMLMinifierResponse,
  TextFormatResponse,
  HashResponse,
  FileHashResponse,
  EncryptionResponse,
  PasswordGenerateRequest,
  PasswordGenerateResponse,
  PasswordCheckRequest,
  PasswordCheckResponse,
  UUIDGenerateRequest,
  UUIDGenerateResponse,
  URLEncodeDecodeRequest,
  URLResponse,
  Base64Response,
  BarcodeResponse,
  PaletteScheme,
  PaletteGeneratorResponse,
  GradientType,
  GradientGeneratorResponse,
  CSVToJSONResponse,
  JSONToCSVResponse,
} from '../types/api';

// Re-export types for backwards compatibility
export type {
  VideoProcessingResponse,
  PDFProcessingResponse,
  ImageProcessingResponse,
  AudioProcessingResponse,
  AudioMetadataResponse,
  RegexMatch,
  RegexResponse,
  UnitConversionResponse,
  QRCodeResponse,
  QRCodeReadResponse,
  CodeFormatterResponse,
  CSSMinifierResponse,
  JSMinifierResponse,
  JSONFormatterResponse,
  JSONMinifierResponse,
  XMLFormatterResponse,
  CodeMinifierResponse,
  HTMLFormatterResponse,
  HTMLValidationResponse,
  HTMLMinifierResponse,
  JSONValidationResponse,
  XMLValidationResponse,
  JSValidationResponse,
  PyValidationResponse,
  LoremIpsumResponse,
  WordCounterRequest,
  WordCounterResponse,
  AccentRemoverRequest,
  AccentRemoverResponse,
  CaseConverterRequest,
  CaseConverterResponse,
  CaseType,
  SlugRequest,
  SlugResponse,
  TextExtractorRequest,
  KeywordExtractorResponse,
  EmailExtractorResponse,
  URLExtractorResponse,
  CSSFormatterResponse,
  JSFormatterResponse,
  XMLMinifierResponse,
  ColorExtractionResponse,
  ColorConversionResponse,
  VideoToGifOptions,
  VideoExtractAudioOptions,
  TextFormatResponse,
  HashResponse,
  FileHashResponse,
  EncryptionResponse,
  PasswordGenerateRequest,
  PasswordGenerateResponse,
  PasswordCheckRequest,
  PasswordCheckResponse,
  UUIDGenerateRequest,
  UUIDGenerateResponse,
  URLEncodeDecodeRequest,
  URLResponse,
  Base64Response,
  BarcodeRequest,
  BarcodeResponse,
  NumberConversionResponse,
  JSONDataGeneratorResponse,
  PaletteScheme,
  PaletteColorInfo,
  PaletteGeneratorRequest,
  PaletteGeneratorResponse,
  GradientType,
  GradientGeneratorRequest,
  GradientGeneratorResponse,
  CSVToJSONResponse,
  JSONToCSVResponse,
} from '../types/api';

// API URL from environment variable with fallback
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Base URL for downloads (without /api/v1)
const BASE_URL = API_URL.replace('/api/v1', '');

const api = axios.create({
  baseURL: API_URL,
  // No timeout for file uploads - let the request complete naturally
  // Don't set Content-Type header here - let axios set it automatically
  // This is important for multipart/form-data (file uploads)
});

// Type for async task response
interface TaskResponse {
  task_id: string;
}

type FormValue = string | number | boolean | File | File[] | null | undefined;

interface PostFormOptions {
  signal?: AbortSignal;
}

/**
 * Re-throw an axios error with the server-provided detail/message as the Error
 * message. For endpoints whose UI surfaces the backend's explanation verbatim.
 */
function rethrowDetail(error: unknown): unknown {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ detail?: string; message?: string }>;
    const detail = axiosError.response?.data?.detail ?? axiosError.response?.data?.message;
    if (detail) return new Error(detail);
  }
  return error;
}

/**
 * POST a multipart/form-data request. Null/undefined fields are skipped, booleans
 * become 'true'/'false', numbers are stringified, arrays append the key multiple
 * times (the FastAPI list convention).
 */
async function postForm<T>(
  path: string,
  fields: Record<string, FormValue>,
  options: PostFormOptions = {}
): Promise<T> {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (value === null || value === undefined) continue;
    if (Array.isArray(value)) {
      value.forEach((item) => formData.append(key, item));
    } else if (typeof value === 'boolean') {
      formData.append(key, value ? 'true' : 'false');
    } else if (typeof value === 'number') {
      formData.append(key, value.toString());
    } else {
      formData.append(key, value);
    }
  }
  const response = await api.post<T>(path, formData, options);
  return response.data;
}

export const ApiService = {
  // Video - Synchronous (existing, for backwards compatibility)
  compressVideo: (file: File, quality: string) =>
    postForm<VideoProcessingResponse>('/video/compress', { file, quality }),

  // Video - Asynchronous with SSE progress tracking
  compressVideoAsync: (file: File, quality: string, signal?: AbortSignal) =>
    postForm<TaskResponse>('/video/compress/async', { file, quality }, { signal }),

  convertVideoAsync: (file: File, outputFormat: string, quality: string, signal?: AbortSignal) =>
    postForm<TaskResponse>(
      '/video/convert/async',
      { file, output_format: outputFormat, quality },
      { signal }
    ),

  convertVideo: (file: File, outputFormat: string, quality: string) =>
    postForm<VideoProcessingResponse>('/video/convert', {
      file,
      output_format: outputFormat,
      quality,
    }),

  rotateVideo: (file: File, angle: number) =>
    postForm<VideoProcessingResponse>('/video/rotate', { file, angle }),

  videoToGif: (file: File, options: VideoToGifOptions = {}) =>
    postForm<VideoProcessingResponse>('/video/to-gif', {
      file,
      start_time: options.start_time,
      duration: options.duration,
      width: options.width,
      fps: options.fps,
      loop: options.loop,
    }),

  extractAudio: (file: File, options: VideoExtractAudioOptions = {}) =>
    postForm<VideoProcessingResponse>('/video/extract-audio', {
      file,
      output_format: options.output_format,
      bitrate: options.bitrate,
    }),

  mergeVideos: (
    files: File[],
    outputFormat: string = 'mp4',
    quality: string = 'medium',
    mergeMode: 'fast' | 'quality' = 'quality'
  ) =>
    postForm<VideoProcessingResponse>('/video/merge', {
      files,
      output_format: outputFormat,
      quality,
      merge_mode: mergeMode,
    }),

  mergeVideosAsync: (
    files: File[],
    outputFormat: string = 'mp4',
    quality: string = 'medium',
    mergeMode: 'fast' | 'quality' = 'quality',
    signal?: AbortSignal
  ) =>
    postForm<TaskResponse>(
      '/video/merge/async',
      { files, output_format: outputFormat, quality, merge_mode: mergeMode },
      { signal }
    ),

  // PDF
  compressPDF: (file: File) =>
    postForm<PDFProcessingResponse>('/pdf/compress', { file }),

  pdfToWord: (file: File) =>
    postForm<PDFProcessingResponse>('/pdf/to-word', { file }),

  wordToPdf: (file: File) =>
    postForm<PDFProcessingResponse>('/pdf/word-to-pdf', { file }),

  mergePDFs: (files: File[]) =>
    postForm<PDFProcessingResponse>('/pdf/merge', { files }),

  splitPDF: (file: File, pages?: string, pageRanges?: string) =>
    postForm<PDFProcessingResponse>('/pdf/split', {
      file,
      pages,
      page_ranges: pageRanges,
    }),

  reorganizePDF: (file: File, pageOrder: string) =>
    postForm<PDFProcessingResponse>('/pdf/reorganize', { file, page_order: pageOrder }),

  extractTextOCR: (file: File, language: string = 'eng') =>
    postForm<PDFProcessingResponse>('/pdf/ocr', { file, language }),

  extractTextOCRAsync: (file: File, language: string = 'eng', signal?: AbortSignal) =>
    postForm<TaskResponse>('/pdf/ocr/async', { file, language }, { signal }),

  passwordPDF: (file: File, action: 'add' | 'remove', password: string) =>
    postForm<PDFProcessingResponse>('/pdf/password', { file, action, password }),

  pdfToImages: (file: File, imageFormat: string = 'png', dpi: number = 150) =>
    postForm<PDFProcessingResponse>('/pdf/to-images', {
      file,
      image_format: imageFormat,
      dpi,
    }),

  imagesToPDF: (files: File[], pageSize?: string) =>
    postForm<PDFProcessingResponse>('/pdf/images-to-pdf', { files, page_size: pageSize }),

  // Image
  compressImage: (file: File, quality: string) =>
    postForm<ImageProcessingResponse>('/image/compress', { file, quality }),

  convertImage: (file: File, outputFormat: string, quality: string) =>
    postForm<ImageProcessingResponse>('/image/convert', {
      file,
      output_format: outputFormat,
      quality,
    }),

  rotateImage: (file: File, angle: number) =>
    postForm<ImageProcessingResponse>('/image/rotate', { file, angle }),

  flipImage: (file: File, direction: string) =>
    postForm<ImageProcessingResponse>('/image/flip', { file, direction }),

  extractColors: (file: File, maxColors: number = 6) =>
    postForm<ColorExtractionResponse>('/image/extract-colors', {
      file,
      max_colors: maxColors,
    }),

  adjustImage: (
    file: File,
    brightness: number = 1.0,
    contrast: number = 1.0,
    saturation: number = 1.0
  ) =>
    postForm<ImageProcessingResponse>('/image/adjust', {
      file,
      brightness,
      contrast,
      saturation,
    }),

  resizeImage: (
    file: File,
    width?: number,
    height?: number,
    maintainAspectRatio: boolean = true,
    resample: string = 'lanczos'
  ) =>
    postForm<ImageProcessingResponse>('/image/resize', {
      file,
      width,
      height,
      maintain_aspect_ratio: maintainAspectRatio,
      resample,
    }),

  filterImage: (file: File, filter: string) =>
    postForm<ImageProcessingResponse>('/image/filters', { file, filter_name: filter }),

  createCollage: (files: File[], rows: number, cols: number, imageOrder: number[]) =>
    postForm<ImageProcessingResponse>('/image/collage', {
      files,
      rows,
      cols,
      image_order: imageOrder.join(','),
    }),

  createIcon: (file: File, size: number = 256) =>
    postForm<ImageProcessingResponse>('/image/to-icon', { file, size }),

  // Audio
  convertAudio: (
    file: File,
    outputFormat: string,
    quality: string = 'medium',
    bitrate: string = '192k'
  ) =>
    postForm<AudioProcessingResponse>('/audio/convert', {
      file,
      output_format: outputFormat,
      quality,
      bitrate,
    }),

  compressAudio: (file: File, quality: string = 'medium', targetBitrate: string = '128k') =>
    postForm<AudioProcessingResponse>('/audio/compress', {
      file,
      quality,
      target_bitrate: targetBitrate,
    }),

  mergeAudio: (
    files: File[],
    outputFormat: string = 'mp3',
    quality: string = 'medium',
    bitrate: string = '192k'
  ) =>
    postForm<AudioProcessingResponse>('/audio/merge', {
      files,
      output_format: outputFormat,
      quality,
      bitrate,
    }),

  getAudioMetadata: (file: File) =>
    postForm<AudioMetadataResponse>('/audio/metadata', { file }),

  // Regex
  testRegex: async (pattern: string, text: string, flags: string) => {
    const response = await api.post<RegexResponse>('/regex/validate', {
      pattern,
      text,
      flags
    });
    return response.data;
  },

  // Units
  convertUnits: async (value: number, fromUnit: string, toUnit: string) => {
    const response = await api.post<UnitConversionResponse>('/units/convert', {
      value,
      from_unit: fromUnit,
      to_unit: toUnit
    });
    return response.data;
  },

  // QR Code
  generateQRCode: async (data: string, size?: number, border?: number, errorCorrection?: string) => {
    const response = await api.post<QRCodeResponse>('/qrcode/generate', {
      data,
      size,
      border,
      error_correction: errorCorrection
    });
    return response.data;
  },

  // QR Code Reader
  readQRCode: (file: File) => postForm<QRCodeReadResponse>('/qrcode/read', { file }),

  // Number Converter
  convertNumber: async (
    number: string,
    fromBase: 'binary' | 'decimal' | 'hexadecimal' | 'octal',
    toBase: 'binary' | 'decimal' | 'hexadecimal' | 'octal'
  ) => {
    const response = await api.post<NumberConversionResponse>('/number-converter/convert', {
      number,
      from_base: fromBase,
      to_base: toBase,
    });
    return response.data;
  },

  // JSON Data Generator
  generateJSONData: async (template: string, iterations: number) => {
    const response = await api.post<JSONDataGeneratorResponse>('/json-data-generator/generate', {
      template,
      iterations,
    });
    return response.data;
  },

  // Barcode Generator
  generateBarcode: async (data: string, barcodeType?: string, width?: number, height?: number, addChecksum?: boolean) => {
    const response = await api.post<BarcodeResponse>('/barcode/generate', {
      data,
      barcode_type: barcodeType || 'code128',
      width: width !== undefined ? width : 1.0,
      height: height !== undefined ? height : 50.0,
      add_checksum: addChecksum !== undefined ? addChecksum : true,
    });
    return response.data;
  },

  // Code Formatter
  formatCode: async (code: string, language?: string, indentSize?: number, indentChar?: string, wrapLineLength?: number) => {
    const response = await api.post<CodeFormatterResponse>('/code-formatter/format', {
      code,
      language: language || 'auto',
      indent_size: indentSize || 2,
      indent_char: indentChar || ' ',
      wrap_line_length: wrapLineLength || 80
    });
    return response.data;
  },

  // CSS Minifier
  minifyCSS: async (css: string) => {
    const response = await api.post<CSSMinifierResponse>('/css-minifier/minify', {
      css
    });
    return response.data;
  },

  // JS Minifier
  minifyJS: async (javascript: string) => {
    const response = await api.post<JSMinifierResponse>('/js-minifier/minify', {
      javascript
    });
    return response.data;
  },

  // JSON Formatter
  formatJSON: async (json: string, indentSize?: number) => {
    const response = await api.post<JSONFormatterResponse>('/json-formatter/format', {
      json,
      indent_size: indentSize || 2
    });
    return response.data;
  },

  // JSON Minifier
  minifyJSON: async (json: string) => {
    const response = await api.post<JSONMinifierResponse>('/json-minifier/minify', {
      json
    });
    return response.data;
  },

  // XML Formatter
  formatXML: async (xml: string, indentSize?: number) => {
    const response = await api.post<XMLFormatterResponse>('/xml-formatter/format', {
      xml,
      indent_size: indentSize || 2
    });
    return response.data;
  },

  // Code Minifier
  minifyCode: async (code: string, language: string = 'auto') => {
    const response = await api.post<CodeMinifierResponse>('/code-minifier/minify', {
      code,
      language
    });
    return response.data;
  },

  // HTML Formatter
  formatHTML: async (html: string, indentSize: number = 2, indentChar: string = ' ') => {
    const response = await api.post<HTMLFormatterResponse>('/html-formatter/format', {
      html,
      indent_size: indentSize,
      indent_char: indentChar
    });
    return response.data;
  },

  // HTML Validator
  validateHTML: async (html: string) => {
    const response = await api.post<HTMLValidationResponse>('/html-validator/validate', {
      html,
    });
    return response.data;
  },

  // JSON Validator
  validateJSON: async (json: string) => {
    const response = await api.post<JSONValidationResponse>('/json-validator/validate', {
      json,
    });
    return response.data;
  },

  // XML Validator
  validateXML: async (xml: string) => {
    const response = await api.post<XMLValidationResponse>('/xml-validator/validate', {
      xml,
    });
    return response.data;
  },

  // JavaScript Validator
  validateJavaScript: async (javascript: string) => {
    const response = await api.post<JSValidationResponse>('/js-validator/validate', {
      javascript,
    });
    return response.data;
  },

  // Python Validator
  validatePython: async (python: string) => {
    const response = await api.post<PyValidationResponse>('/py-validator/validate', {
      python,
    });
    return response.data;
  },

  // Lorem Ipsum Generator
  generateLoremIpsum: async (type: 'paragraphs' | 'words' | 'sentences', count: number, startWithLorem?: boolean) => {
    const response = await api.post<LoremIpsumResponse>('/lorem-ipsum/generate', {
      type,
      count,
      start_with_lorem: startWithLorem,
    });
    return response.data;
  },

  // Word Counter
  countWords: async (text: string) => {
    const response = await api.post<WordCounterResponse>('/word-counter/count', {
      text,
    });
    return response.data;
  },

  // Accent Remover
  removeAccents: async (text: string) => {
    const response = await api.post<AccentRemoverResponse>('/accent-remover/remove', {
      text,
    });
    return response.data;
  },

  // Case Converter
  convertCase: async (text: string, caseType: CaseType) => {
    const response = await api.post<CaseConverterResponse>('/case-converter/convert', {
      text,
      case_type: caseType,
    });
    return response.data;
  },

  // Slug Generator
  generateSlug: async (text: string) => {
    const response = await api.post<SlugResponse>('/slug-generator/generate', {
      text,
    });
    return response.data;
  },

  // Text Extractors
  extractKeywords: async (text: string) => {
    const response = await api.post<KeywordExtractorResponse>('/text-extractor/keywords', {
      text,
    });
    return response.data;
  },

  extractEmails: async (text: string) => {
    const response = await api.post<EmailExtractorResponse>('/text-extractor/emails', {
      text,
    });
    return response.data;
  },

  extractURLs: async (text: string) => {
    const response = await api.post<URLExtractorResponse>('/text-extractor/urls', {
      text,
    });
    return response.data;
  },

  // Palette Generator
  generatePalette: async (baseColor: string, scheme: PaletteScheme, count: number) => {
    const response = await api.post<PaletteGeneratorResponse>('/palette-generator/generate', {
      base_color: baseColor,
      scheme,
      count,
    });
    return response.data;
  },

  // Gradient Generator
  generateGradient: async (
    colors: string[],
    type: GradientType,
    width: number,
    height: number,
    angle: number,
    stops?: number[]
  ) => {
    const response = await api.post<GradientGeneratorResponse>('/gradient-generator/generate', {
      colors,
      type,
      width,
      height,
      angle,
      stops,
    });
    return response.data;
  },

  // HTML Minifier
  minifyHTML: async (html: string) => {
    const response = await api.post<HTMLMinifierResponse>('/html-minifier/minify', {
      html
    });
    return response.data;
  },

  // CSS Formatter
  formatCSS: async (css: string, indentSize: number = 2, indentChar: string = ' ') => {
    const response = await api.post<CSSFormatterResponse>('/css-formatter/format', {
      css,
      indent_size: indentSize,
      indent_char: indentChar
    });
    return response.data;
  },

  // JS Formatter
  formatJS: async (javascript: string, indentSize: number = 2, indentChar: string = ' ', wrapLineLength: number = 80) => {
    const response = await api.post<JSFormatterResponse>('/js-formatter/format', {
      javascript,
      indent_size: indentSize,
      indent_char: indentChar,
      wrap_line_length: wrapLineLength
    });
    return response.data;
  },

  // XML Minifier
  minifyXML: async (xml: string) => {
    const response = await api.post<XMLMinifierResponse>('/xml-minifier/minify', {
      xml
    });
    return response.data;
  },

  // Text Formatter (literal newline conversion)
  formatText: async (text: string) => {
    const response = await api.post<TextFormatResponse>('/text/format', {
      text,
    });
    return response.data;
  },

  // Hash Generator
  generateHash: async (
    text: string,
    algorithm: 'md5' | 'sha1' | 'sha256' | 'sha512' = 'sha256',
    uppercase = false,
    salt?: string
  ) => {
    const response = await api.post<HashResponse>('/hash/generate', {
      text,
      algorithm,
      uppercase,
      ...(salt ? { salt } : {}),
    });
    return response.data;
  },

  // Password tools
  generatePassword: async (payload: PasswordGenerateRequest) => {
    const response = await api.post<PasswordGenerateResponse>('/password/generate', payload);
    return response.data;
  },

  checkPassword: async (payload: PasswordCheckRequest) => {
    const response = await api.post<PasswordCheckResponse>('/password/check', payload);
    return response.data;
  },

  // File Hash
  hashFile: (
    file: File,
    algorithm: 'md5' | 'sha1' | 'sha256' | 'sha512' = 'sha256',
    uppercase: boolean = false
  ) => postForm<FileHashResponse>('/security/file-hash', { file, algorithm, uppercase }),

  // File Encryption
  encryptFile: async (file: File, password: string) => {
    try {
      return await postForm<EncryptionResponse>('/security/encrypt', { file, password });
    } catch (error) {
      throw rethrowDetail(error);
    }
  },

  decryptFile: async (file: File, password: string) => {
    try {
      return await postForm<EncryptionResponse>('/security/decrypt', { file, password });
    } catch (error) {
      throw rethrowDetail(error);
    }
  },

  // UUID Generator
  generateUUIDs: async (payload: UUIDGenerateRequest = {}) => {
    const response = await api.post<UUIDGenerateResponse>('/uuid/generate', payload);
    return response.data;
  },

  // URL Encoder / Decoder
  encodeURL: async (text: string) => {
    const response = await api.post<URLResponse>('/url/encode', { text } satisfies URLEncodeDecodeRequest);
    return response.data;
  },
  decodeURL: async (text: string) => {
    const response = await api.post<URLResponse>('/url/decode', { text } satisfies URLEncodeDecodeRequest);
    return response.data;
  },

  // Base64
  encodeBase64: async (text: string) => {
    const response = await api.post<Base64Response>('/base64/encode', { text });
    return response.data;
  },
  decodeBase64: async (text: string) => {
    const response = await api.post<Base64Response>('/base64/decode', { text });
    return response.data;
  },
 
  // Color Converter
  convertColor: async (color: string) => {
    const response = await api.post<ColorConversionResponse>('/color/convert', {
      color,
    });
    return response.data;
  },
  
  // CSV Converter
  csvToJSON: (file: File) =>
    postForm<CSVToJSONResponse>('/csv-converter/csv-to-json', { file }),

  jsonToCSV: (file: File) =>
    postForm<JSONToCSVResponse>('/csv-converter/json-to-csv', { file }),
  
  // Helper for download URL
  getDownloadUrl: (path: string) => `${BASE_URL}${path}`,
  
  // Task cancellation
  cancelTask: async (taskId: string) => {
    const response = await api.post(`/tasks/${taskId}/cancel`);
    return response.data;
  }
};
