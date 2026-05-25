import React from 'react';
import { Code2 } from 'lucide-react';
import { useCodeFormatter } from '../hooks/useCodeFormatter';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

const LANGUAGE_OPTIONS = [
  { value: 'auto', labelKey: 'codeFormatter.language.auto' },
  { value: 'javascript', labelKey: 'codeFormatter.language.javascript' },
  { value: 'json', labelKey: 'codeFormatter.language.json' },
  { value: 'xml', labelKey: 'codeFormatter.language.xml' },
  { value: 'html', labelKey: 'codeFormatter.language.html' },
  { value: 'css', labelKey: 'codeFormatter.language.css' },
];

const EXT_BY_LANGUAGE: Record<string, string> = {
  json: 'json',
  xml: 'xml',
  html: 'html',
  css: 'css',
  javascript: 'js',
  auto: 'txt',
};

export const CodeFormatterScreen: React.FC = () => {
  const mutation = useCodeFormatter();
  return (
    <TextTransformScreen
      namespace="codeFormatter"
      icon={Code2}
      actionIcon={Code2}
      inputFieldId="code-input"
      outputExt={(opts) => EXT_BY_LANGUAGE[opts.language] ?? 'txt'}
      outputMime="text/plain"
      outputFilenameStem="formatted"
      mutation={mutation}
      buildVariables={(text, opts) => ({
        code: text,
        language: opts.language,
        indentSize: opts.indentSize,
        indentChar: opts.indentChar,
        wrapLineLength: opts.wrapLineLength,
      })}
      showLanguage
      languageOptions={LANGUAGE_OPTIONS}
      showIndentSize
      showIndentChar
      showWrapLength
    />
  );
};

export default CodeFormatterScreen;
