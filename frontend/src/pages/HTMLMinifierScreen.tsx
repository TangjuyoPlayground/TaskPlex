import React from 'react';
import { Minimize2 } from 'lucide-react';
import { useHTMLMinifier } from '../hooks/useHTMLMinifier';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const HTMLMinifierScreen: React.FC = () => {
  const mutation = useHTMLMinifier();
  return (
    <TextTransformScreen
      namespace="htmlMinifier"
      icon={Minimize2}
      actionIcon={Minimize2}
      inputFieldId="html-input"
      outputExt="html"
      outputMime="text/html"
      outputFilenameStem="minified"
      mutation={mutation}
      buildVariables={(text) => ({ html: text })}
      showCompression
    />
  );
};

export default HTMLMinifierScreen;
