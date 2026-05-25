import React from 'react';
import { FileCode } from 'lucide-react';
import { useJSFormatter } from '../hooks/useJSFormatter';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const JSFormatterScreen: React.FC = () => {
  const mutation = useJSFormatter();
  return (
    <TextTransformScreen
      namespace="jsFormatter"
      icon={FileCode}
      actionIcon={FileCode}
      inputFieldId="javascript-input"
      outputExt="js"
      outputMime="text/javascript"
      outputFilenameStem="formatted"
      mutation={mutation}
      buildVariables={(text, opts) => ({
        javascript: text,
        indentSize: opts.indentSize,
        indentChar: opts.indentChar,
        wrapLineLength: opts.wrapLineLength,
      })}
      showIndentSize
      showIndentChar
      showWrapLength
    />
  );
};

export default JSFormatterScreen;
