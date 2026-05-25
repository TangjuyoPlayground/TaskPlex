import React from 'react';
import { Minimize2 } from 'lucide-react';
import { useJSONMinifier } from '../hooks/useJSONMinifier';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const JSONMinifierScreen: React.FC = () => {
  const mutation = useJSONMinifier();
  return (
    <TextTransformScreen
      namespace="jsonMinifier"
      icon={Minimize2}
      actionIcon={Minimize2}
      inputFieldId="json-input"
      outputExt="json"
      outputMime="application/json"
      outputFilenameStem="minified"
      mutation={mutation}
      buildVariables={(text) => ({ json: text })}
      showCompression
    />
  );
};

export default JSONMinifierScreen;
