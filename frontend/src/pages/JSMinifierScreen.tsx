import React from 'react';
import { Minimize2 } from 'lucide-react';
import { useJSMinifier } from '../hooks/useJSMinifier';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const JSMinifierScreen: React.FC = () => {
  const mutation = useJSMinifier();
  return (
    <TextTransformScreen
      namespace="jsMinifier"
      icon={Minimize2}
      actionIcon={Minimize2}
      inputFieldId="javascript-input"
      outputExt="js"
      outputMime="text/javascript"
      outputFilenameStem="minified"
      mutation={mutation}
      buildVariables={(text) => ({ javascript: text })}
      showCompression
    />
  );
};

export default JSMinifierScreen;
