import React from 'react';
import { FileCode } from 'lucide-react';
import { useHTMLFormatter } from '../hooks/useHTMLFormatter';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const HTMLFormatterScreen: React.FC = () => {
  const mutation = useHTMLFormatter();
  return (
    <TextTransformScreen
      namespace="htmlFormatter"
      icon={FileCode}
      actionIcon={FileCode}
      inputFieldId="html-input"
      outputExt="html"
      outputMime="text/html"
      outputFilenameStem="formatted"
      mutation={mutation}
      buildVariables={(text, opts) => ({
        html: text,
        indentSize: opts.indentSize,
        indentChar: opts.indentChar,
      })}
      showIndentSize
      showIndentChar
    />
  );
};

export default HTMLFormatterScreen;
