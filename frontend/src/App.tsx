import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Layout } from './components/Layout';
import { LoadingFallback } from './components/LoadingFallback';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { DownloadNotificationProvider } from './contexts/DownloadNotificationContext';
import { HotkeysProvider } from './contexts/HotkeysContext';
import { DownloadNotifications } from './components/ui';
import { getAllModules } from './config/modules';

const HomeDashboard = lazy(() => import('./pages/HomeDashboard'));
const SettingsScreen = lazy(() => import('./pages/SettingsScreen'));

const VideoScreen = lazy(() => import('./pages/VideoScreen'));
const RotateVideoScreen = lazy(() => import('./pages/RotateVideoScreen'));
const ExtractAudioScreen = lazy(() => import('./pages/ExtractAudioScreen'));
const VideoToGIFScreen = lazy(() => import('./pages/VideoToGIFScreen'));
const VideoMergeScreen = lazy(() => import('./pages/VideoMergeScreen'));

const ImageScreen = lazy(() => import('./pages/ImageScreen'));
const RotateImageScreen = lazy(() => import('./pages/RotateImageScreen'));
const FlipImageScreen = lazy(() => import('./pages/FlipImageScreen'));
const ImageToIconScreen = lazy(() => import('./pages/ImageToIconScreen'));
const AdjustImageScreen = lazy(() => import('./pages/AdjustImageScreen'));
const FilterImageScreen = lazy(() => import('./pages/FilterImageScreen'));
const ExtractColorsScreen = lazy(() => import('./pages/ExtractColorsScreen'));
const ResizeImageScreen = lazy(() => import('./pages/ResizeImageScreen'));
const CreateCollageScreen = lazy(() => import('./pages/CreateCollageScreen'));

const AudioConvertScreen = lazy(() => import('./pages/AudioConvertScreen'));
const AudioCompressScreen = lazy(() => import('./pages/AudioCompressScreen'));
const AudioMergeScreen = lazy(() => import('./pages/AudioMergeScreen'));
const AudioMetadataScreen = lazy(() => import('./pages/AudioMetadataScreen'));

const PDFCompress = lazy(() => import('./pages/pdf/PDFCompress'));
const PDFMerge = lazy(() => import('./pages/pdf/PDFMerge'));
const PDFSplit = lazy(() => import('./pages/pdf/PDFSplit'));
const PDFReorganize = lazy(() => import('./pages/pdf/PDFReorganize'));
const PDFOCR = lazy(() => import('./pages/pdf/PDFOCR'));
const PDFPassword = lazy(() => import('./pages/pdf/PDFPassword'));
const PDFToImages = lazy(() => import('./pages/pdf/PDFToImagesScreen'));
const ImagesToPDF = lazy(() => import('./pages/pdf/ImagesToPDFScreen'));

const RegexScreen = lazy(() => import('./pages/RegexScreen'));
const UnitsScreen = lazy(() => import('./pages/UnitsScreen'));
const QRCodeScreen = lazy(() => import('./pages/QRCodeScreen'));
const QRCodeReaderScreen = lazy(() => import('./pages/QRCodeReaderScreen'));
const BarcodeGeneratorScreen = lazy(() => import('./pages/BarcodeGeneratorScreen'));
const ColorConverterScreen = lazy(() => import('./pages/ColorConverterScreen'));
const NumberConverterScreen = lazy(() => import('./pages/NumberConverterScreen'));
const LoremIpsumScreen = lazy(() => import('./pages/LoremIpsumScreen'));
const WordCounterScreen = lazy(() => import('./pages/WordCounterScreen'));
const AccentRemoverScreen = lazy(() => import('./pages/AccentRemoverScreen'));
const CaseConverterScreen = lazy(() => import('./pages/CaseConverterScreen'));
const SlugGeneratorScreen = lazy(() => import('./pages/SlugGeneratorScreen'));
const KeywordExtractorScreen = lazy(() => import('./pages/KeywordExtractorScreen'));
const EmailExtractorScreen = lazy(() => import('./pages/EmailExtractorScreen'));
const URLExtractorScreen = lazy(() => import('./pages/URLExtractorScreen'));
const PaletteGeneratorScreen = lazy(() => import('./pages/PaletteGeneratorScreen'));
const GradientGeneratorScreen = lazy(() => import('./pages/GradientGeneratorScreen'));
const JSONDataGeneratorScreen = lazy(() => import('./pages/JSONDataGeneratorScreen'));
const CSVToJSONScreen = lazy(() => import('./pages/CSVToJSONScreen'));
const JSONToCSVScreen = lazy(() => import('./pages/JSONToCSVScreen'));
const TextFormatterScreen = lazy(() => import('./pages/TextFormatterScreen'));

const CodeFormatterScreen = lazy(() => import('./pages/CodeFormatterScreen'));
const CodeMinifierScreen = lazy(() => import('./pages/CodeMinifierScreen'));
const JSONFormatterScreen = lazy(() => import('./pages/JSONFormatterScreen'));
const JSONMinifierScreen = lazy(() => import('./pages/JSONMinifierScreen'));
const XMLFormatterScreen = lazy(() => import('./pages/XMLFormatterScreen'));
const XMLMinifierScreen = lazy(() => import('./pages/XMLMinifierScreen'));
const HTMLFormatterScreen = lazy(() => import('./pages/HTMLFormatterScreen'));
const HTMLMinifierScreen = lazy(() => import('./pages/HTMLMinifierScreen'));
const CSSFormatterScreen = lazy(() => import('./pages/CSSFormatterScreen'));
const CSSMinifierScreen = lazy(() => import('./pages/CSSMinifierScreen'));
const JSFormatterScreen = lazy(() => import('./pages/JSFormatterScreen'));
const JSMinifierScreen = lazy(() => import('./pages/JSMinifierScreen'));

const HTMLValidatorScreen = lazy(() => import('./pages/HTMLValidatorScreen'));
const JSONValidatorScreen = lazy(() => import('./pages/JSONValidatorScreen'));
const XMLValidatorScreen = lazy(() => import('./pages/XMLValidatorScreen'));
const JSValidatorScreen = lazy(() => import('./pages/JSValidatorScreen'));
const PyValidatorScreen = lazy(() => import('./pages/PyValidatorScreen'));

const HashGeneratorScreen = lazy(() => import('./pages/HashGeneratorScreen'));
const FileHashScreen = lazy(() => import('./pages/FileHashScreen'));
const FileEncryptionScreen = lazy(() => import('./pages/FileEncryptionScreen'));
const PasswordGeneratorScreen = lazy(() => import('./pages/PasswordGeneratorScreen'));
const PasswordCheckerScreen = lazy(() => import('./pages/PasswordCheckerScreen'));
const UUIDGeneratorScreen = lazy(() => import('./pages/UUIDGeneratorScreen'));
const URLEncoderScreen = lazy(() => import('./pages/URLEncoderScreen'));
const Base64Screen = lazy(() => import('./pages/Base64Screen'));
const Base64EncodeScreen = lazy(() => import('./pages/Base64EncodeScreen'));
const Base64DecodeScreen = lazy(() => import('./pages/Base64DecodeScreen'));

// Map module IDs to their corresponding lazy-loaded components
const componentMap: Record<string, React.LazyExoticComponent<React.ComponentType<Record<string, unknown>>>> = {
  // Video
  'video-compress': VideoScreen,
  'video-convert': VideoScreen,
  'video-rotate': RotateVideoScreen,
  'video-extract-audio': ExtractAudioScreen,
  'video-to-gif': VideoToGIFScreen,
  'video-merge': VideoMergeScreen,

  // Audio
  'audio-convert': AudioConvertScreen,
  'audio-compress': AudioCompressScreen,
  'audio-merge': AudioMergeScreen,
  'audio-metadata': AudioMetadataScreen,

  // Image
  'image-compress': ImageScreen,
  'image-convert': ImageScreen,
  'image-rotate': RotateImageScreen,
  'image-flip': FlipImageScreen,
  'image-to-icon': ImageToIconScreen,
  'image-adjust': AdjustImageScreen,
  'image-filters': FilterImageScreen,
  'image-extract-colors': ExtractColorsScreen,
  'image-collage': CreateCollageScreen,
  'image-resize': ResizeImageScreen,

  // PDF
  'pdf-compress': PDFCompress,
  'pdf-merge': PDFMerge,
  'pdf-split': PDFSplit,
  'pdf-reorganize': PDFReorganize,
  'pdf-ocr': PDFOCR,
  'pdf-password': PDFPassword,
  'pdf-to-images': PDFToImages,
  'pdf-images-to-pdf': ImagesToPDF,

  // Developer
  'regex': RegexScreen,
  'units': UnitsScreen,
  'qr-generator': QRCodeScreen,
  'qr-reader': QRCodeReaderScreen,
  'barcode-generator': BarcodeGeneratorScreen,
  'color-converter': ColorConverterScreen,
  'number-converter': NumberConverterScreen,
  'lorem-ipsum': LoremIpsumScreen,
  'word-counter': WordCounterScreen,
  'accent-remover': AccentRemoverScreen,
  'case-converter': CaseConverterScreen,
  'slug-generator': SlugGeneratorScreen,
  'keyword-extractor': KeywordExtractorScreen,
  'email-extractor': EmailExtractorScreen,
  'url-extractor': URLExtractorScreen,
  'palette-generator': PaletteGeneratorScreen,
  'gradient-generator': GradientGeneratorScreen,
  'fake-data-generator': JSONDataGeneratorScreen,

  // Data
  'csv-to-json': CSVToJSONScreen,
  'json-to-csv': JSONToCSVScreen,

  // Format / minify
  'code-formatter': CodeFormatterScreen,
  'code-minifier': CodeMinifierScreen,
  'html-formatter': HTMLFormatterScreen,
  'html-minifier': HTMLMinifierScreen,
  'css-formatter': CSSFormatterScreen,
  'css-minifier': CSSMinifierScreen,
  'js-formatter': JSFormatterScreen,
  'js-minifier': JSMinifierScreen,
  'json-formatter': JSONFormatterScreen,
  'json-minifier': JSONMinifierScreen,
  'xml-formatter': XMLFormatterScreen,
  'xml-minifier': XMLMinifierScreen,
  'text-format': TextFormatterScreen,

  // Validators
  'html-validator': HTMLValidatorScreen,
  'json-validator': JSONValidatorScreen,
  'xml-validator': XMLValidatorScreen,
  'js-validator': JSValidatorScreen,
  'py-validator': PyValidatorScreen,

  // Security
  'hash-generator': HashGeneratorScreen,
  'password-generator': PasswordGeneratorScreen,
  'password-checker': PasswordCheckerScreen,
  'file-encryption': FileEncryptionScreen,
  'file-hash': FileHashScreen,
  'uuid-generator': UUIDGeneratorScreen,
  'url-encoder': URLEncoderScreen,
  'base64-encoder': Base64Screen,
  'base64-only-encode': Base64EncodeScreen,
  'base64-only-decode': Base64DecodeScreen,
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes cache by default
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

function App() {
  const allModules = getAllModules();

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <FavoritesProvider>
            <DownloadNotificationProvider>
              <BrowserRouter>
                <HotkeysProvider>
                <Suspense fallback={<LoadingFallback />}>
                  <Routes>
                    <Route path="/" element={<Layout />}>
                      <Route index element={<HomeDashboard />} />

                      {/* Dynamically generate routes from module registry */}
                      {allModules.map((module) => {
                        const Component = componentMap[module.id];
                        if (!Component) return null;

                        return (
                          <Route
                            key={module.id}
                            path={module.path}
                            element={<Component />}
                          />
                        );
                      })}

                      <Route path="settings" element={<SettingsScreen />} />
                    </Route>
                  </Routes>
                </Suspense>
                {/* Download notifications toast */}
                <DownloadNotifications />
                </HotkeysProvider>
              </BrowserRouter>
            </DownloadNotificationProvider>
          </FavoritesProvider>
        </ThemeProvider>
        {/* Devtools only in development */}
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
