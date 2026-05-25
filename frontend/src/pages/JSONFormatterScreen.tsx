import React from 'react';
import { Braces, Code2 } from 'lucide-react';
import { useJSONFormatter } from '../hooks/useJSONFormatter';
import { TextTransformScreen } from '../components/screens/TextTransformScreen';

export const JSONFormatterScreen: React.FC = () => {
  const mutation = useJSONFormatter();
  return (
    <TextTransformScreen
      namespace="jsonFormatter"
      icon={Braces}
      actionIcon={Code2}
      inputFieldId="json-input"
      outputExt="json"
      outputMime="application/json"
      outputFilenameStem="formatted"
      mutation={mutation}
      buildVariables={(text, opts) => ({ json: text, indentSize: opts.indentSize })}
      showIndentSize
    />
  );
};

export default JSONFormatterScreen;
