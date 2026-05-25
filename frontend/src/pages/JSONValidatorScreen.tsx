import React from 'react';
import { FileJson } from 'lucide-react';
import { useJSONValidator } from '../hooks/useJSONValidator';
import { ValidatorScreen } from '../components/screens/ValidatorScreen';

export const JSONValidatorScreen: React.FC = () => {
  const mutation = useJSONValidator();
  return (
    <ValidatorScreen
      namespace="jsonValidator"
      icon={FileJson}
      accent="yellow"
      mutation={mutation}
      buildVariables={(text) => ({ json: text })}
    />
  );
};

export default JSONValidatorScreen;
