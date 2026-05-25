import React from 'react';
import { Palette } from 'lucide-react';
import { useCSSFormatter } from '../hooks/useCSSFormatter';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const CSSFormatterScreen: React.FC = () => {
  const mutation = useCSSFormatter();
  return (
    <TextTransformScreen
      namespace="cssFormatter"
      icon={Palette}
      actionIcon={Palette}
      inputFieldId="css-input"
      outputExt="css"
      outputMime="text/css"
      outputFilenameStem="formatted"
      mutation={mutation}
      buildVariables={(text, opts) => ({
        css: text,
        indentSize: opts.indentSize,
        indentChar: opts.indentChar,
      })}
      showIndentSize
      showIndentChar
    />
  );
};

export default CSSFormatterScreen;
