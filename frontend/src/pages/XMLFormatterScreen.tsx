import React from 'react';
import { Code, Code2 } from 'lucide-react';
import { useXMLFormatter } from '../hooks/useXMLFormatter';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const XMLFormatterScreen: React.FC = () => {
  const mutation = useXMLFormatter();
  return (
    <TextTransformScreen
      namespace="xmlFormatter"
      icon={Code}
      actionIcon={Code2}
      inputFieldId="xml-input"
      outputExt="xml"
      outputMime="application/xml"
      outputFilenameStem="formatted"
      mutation={mutation}
      buildVariables={(text, opts) => ({ xml: text, indentSize: opts.indentSize })}
      showIndentSize
    />
  );
};

export default XMLFormatterScreen;
