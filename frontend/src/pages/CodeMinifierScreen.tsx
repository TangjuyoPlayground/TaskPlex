import React from 'react';
import { Minimize2 } from 'lucide-react';
import { useCodeMinifier } from '../hooks/useCodeMinifier';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

const LANGUAGE_OPTIONS = [
  { value: 'auto', labelKey: 'codeMinifier.language.auto' },
  { value: 'javascript', labelKey: 'codeMinifier.language.javascript' },
  { value: 'json', labelKey: 'codeMinifier.language.json' },
  { value: 'xml', labelKey: 'codeMinifier.language.xml' },
  { value: 'html', labelKey: 'codeMinifier.language.html' },
  { value: 'css', labelKey: 'codeMinifier.language.css' },
];

const EXT_BY_LANGUAGE: Record<string, string> = {
  json: 'json',
  xml: 'xml',
  html: 'html',
  css: 'css',
  javascript: 'js',
  auto: 'txt',
};

export const CodeMinifierScreen: React.FC = () => {
  const mutation = useCodeMinifier();
  return (
    <TextTransformScreen
      namespace="codeMinifier"
      icon={Minimize2}
      actionIcon={Minimize2}
      inputFieldId="code-input"
      outputExt={(opts) => EXT_BY_LANGUAGE[opts.language] ?? 'txt'}
      outputMime="text/plain"
      outputFilenameStem="minified"
      mutation={mutation}
      buildVariables={(text, opts) => ({
        code: text,
        language: opts.language,
      })}
      showLanguage
      languageOptions={LANGUAGE_OPTIONS}
      showCompression
    />
  );
};

export default CodeMinifierScreen;
