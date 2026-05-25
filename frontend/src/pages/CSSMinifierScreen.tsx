import React from 'react';
import { Minimize2 } from 'lucide-react';
import { useCSSMinifier } from '../hooks/useCSSMinifier';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const CSSMinifierScreen: React.FC = () => {
  const mutation = useCSSMinifier();
  return (
    <TextTransformScreen
      namespace="cssMinifier"
      icon={Minimize2}
      actionIcon={Minimize2}
      inputFieldId="css-input"
      outputExt="css"
      outputMime="text/css"
      outputFilenameStem="minified"
      mutation={mutation}
      buildVariables={(text) => ({ css: text })}
      showCompression
    />
  );
};

export default CSSMinifierScreen;
