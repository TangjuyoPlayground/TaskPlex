import React, { useCallback, useState } from 'react';
import { Copy, Download, RefreshCw } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { UseMutationResult } from '@tanstack/react-query';

export interface TextTransformOptions {
  indentSize: number;
  indentChar: string;
  wrapLineLength: number;
  language: string;
}

export interface TextTransformResult {
  success: boolean;
  message: string;
  result?: string;
  original_size?: number;
  result_size?: number;
  compression_ratio?: number;
}

export interface LanguageOption {
  value: string;
  labelKey: string;
}

type Resolver<T> = T | ((opts: TextTransformOptions) => T);

export interface TextTransformScreenProps<TVariables> {
  namespace: string;
  icon: LucideIcon;
  actionIcon: LucideIcon;
  inputFieldId: string;
  outputExt: Resolver<string>;
  outputMime: Resolver<string>;
  outputFilenameStem: 'formatted' | 'minified';
  mutation: UseMutationResult<TextTransformResult, Error, TVariables>;
  buildVariables: (text: string, opts: TextTransformOptions) => TVariables;
  showIndentSize?: boolean;
  showIndentChar?: boolean;
  showWrapLength?: boolean;
  showLanguage?: boolean;
  languageOptions?: LanguageOption[];
  defaultLanguage?: string;
  showCompression?: boolean;
}

export function TextTransformScreen<TVariables>({
  namespace,
  icon: Icon,
  actionIcon: ActionIcon,
  inputFieldId,
  outputExt,
  outputMime,
  outputFilenameStem,
  mutation,
  buildVariables,
  showIndentSize,
  showIndentChar,
  showWrapLength,
  showLanguage,
  languageOptions = [],
  defaultLanguage = 'auto',
  showCompression,
}: TextTransformScreenProps<TVariables>) {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [indentSize, setIndentSize] = useState(2);
  const [indentChar, setIndentChar] = useState(' ');
  const [wrapLineLength, setWrapLineLength] = useState(80);
  const [language, setLanguage] = useState(defaultLanguage);

  const { mutate, data: result, isPending: loading, error, reset } = mutation;

  const handleAction = useCallback(() => {
    if (!input.trim()) return;
    mutate(buildVariables(input, { indentSize, indentChar, wrapLineLength, language }));
  }, [input, indentSize, indentChar, wrapLineLength, language, mutate, buildVariables]);

  const handleCopy = useCallback(() => {
    if (result?.result) {
      navigator.clipboard.writeText(result.result);
    }
  }, [result]);

  const handleDownload = useCallback(() => {
    if (!result?.result) return;
    const opts = { indentSize, indentChar, wrapLineLength, language };
    const ext = typeof outputExt === 'function' ? outputExt(opts) : outputExt;
    const mime = typeof outputMime === 'function' ? outputMime(opts) : outputMime;
    const blob = new Blob([result.result], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${outputFilenameStem}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [result, outputExt, outputMime, outputFilenameStem, indentSize, indentChar, wrapLineLength, language]);

  const handleReset = useCallback(() => {
    setInput('');
    reset();
  }, [reset]);

  const errorMessage =
    error instanceof Error
      ? error.message
      : result && !result.success
        ? result.message
        : null;

  const hasSettings = showIndentSize || showIndentChar || showWrapLength || showLanguage;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-3">
          <Icon className="text-yellow-600 dark:text-yellow-400" size={32} />
          {t(`${namespace}.title`)}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">{t(`${namespace}.description`)}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT: INPUT */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <label
                htmlFor={inputFieldId}
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {t(`${namespace}.inputLabel`)}
              </label>
              <button
                onClick={handleReset}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                {t('common.reset')}
              </button>
            </div>
            <textarea
              id={inputFieldId}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t(`${namespace}.inputPlaceholder`)}
              className="w-full h-96 p-4 font-mono text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              {input.length} {t(`${namespace}.sizeUnit`)}
            </p>
          </div>

          {/* Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-4">
            {hasSettings && (
              <>
                {showLanguage && (
                  <div>
                    <label
                      htmlFor="transform-language"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      {t(`${namespace}.languageLabel`)}
                    </label>
                    <select
                      id="transform-language"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 focus:border-transparent text-gray-900 dark:text-white"
                    >
                      {languageOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {t(opt.labelKey)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {(showIndentSize || showIndentChar) && (
                  <div className={showIndentChar ? 'grid grid-cols-2 gap-4' : ''}>
                    {showIndentSize && (
                      <div>
                        <label
                          htmlFor="indent-size"
                          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                          {t(`${namespace}.indentSize`)}
                        </label>
                        <input
                          id="indent-size"
                          type="number"
                          min="1"
                          max="8"
                          value={indentSize}
                          onChange={(e) => setIndentSize(Number(e.target.value))}
                          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>
                    )}

                    {showIndentChar && (
                      <div>
                        <label
                          htmlFor="indent-char"
                          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                          {t(`${namespace}.indentChar`)}
                        </label>
                        <select
                          id="indent-char"
                          value={indentChar}
                          onChange={(e) => setIndentChar(e.target.value)}
                          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 focus:border-transparent text-gray-900 dark:text-white"
                        >
                          <option value=" ">{t(`${namespace}.space`)}</option>
                          <option value="\t">{t(`${namespace}.tab`)}</option>
                        </select>
                      </div>
                    )}
                  </div>
                )}

                {showWrapLength && (
                  <div>
                    <label
                      htmlFor="wrap-length"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      {t(`${namespace}.wrapLineLength`)} ({wrapLineLength})
                    </label>
                    <input
                      id="wrap-length"
                      type="range"
                      min="0"
                      max="200"
                      value={wrapLineLength}
                      onChange={(e) => setWrapLineLength(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-600 dark:accent-yellow-400"
                    />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                      <span>0 ({t(`${namespace}.noWrap`)})</span>
                      <span>200</span>
                    </div>
                  </div>
                )}
              </>
            )}

            <button
              onClick={handleAction}
              disabled={loading || !input.trim()}
              className="w-full py-3 bg-yellow-600 text-white rounded-lg font-bold hover:bg-yellow-700 transition-all shadow-lg hover:shadow-yellow-200 dark:hover:shadow-yellow-900/30 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  {t(`${namespace}.actionInProgress`)}
                </>
              ) : (
                <>
                  <ActionIcon className="w-5 h-5" />
                  {t(`${namespace}.actionLabel`)}
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT: OUTPUT */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t(`${namespace}.outputLabel`)}
              </label>
              {result?.result && (
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    {t('common.copy')}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {t('common.download')}
                  </button>
                </div>
              )}
            </div>
            <textarea
              readOnly
              value={result?.result || ''}
              placeholder={t(`${namespace}.outputPlaceholder`)}
              className="w-full h-96 p-4 font-mono text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
            />
            {result?.result && (
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">
                      {t(`${namespace}.sizeOriginal`)}:
                    </span>
                    <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                      {result.original_size} {t(`${namespace}.sizeUnit`)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">
                      {t(`${namespace}.sizeResult`)}:
                    </span>
                    <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                      {result.result_size} {t(`${namespace}.sizeUnit`)}
                    </span>
                  </div>
                  {showCompression && result.compression_ratio !== undefined && (
                    <div className="col-span-2">
                      <span className="text-gray-600 dark:text-gray-400">
                        {t(`${namespace}.compressionRatio`)}:
                      </span>
                      <span className="ml-2 font-semibold text-green-600 dark:text-green-400">
                        {result.compression_ratio}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {errorMessage && (
            <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg border border-red-100 dark:border-red-800">
              {errorMessage}
            </div>
          )}

          {result && result.success && (
            <div className="p-4 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg border border-green-100 dark:border-green-800">
              {result.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
