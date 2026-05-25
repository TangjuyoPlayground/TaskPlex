import React from 'react';
import { Minimize2 } from 'lucide-react';
import { useXMLMinifier } from '../hooks/useXMLMinifier';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const XMLMinifierScreen: React.FC = () => {
  const mutation = useXMLMinifier();
  return (
    <TextTransformScreen
      namespace="xmlMinifier"
      icon={Minimize2}
      actionIcon={Minimize2}
      inputFieldId="xml-input"
      outputExt="xml"
      outputMime="text/xml"
      outputFilenameStem="minified"
      mutation={mutation}
      buildVariables={(text) => ({ xml: text })}
      showCompression
    />
  );
};

export default XMLMinifierScreen;
