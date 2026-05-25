import React from 'react';
import { FileCode } from 'lucide-react';
import { useHTMLValidator } from '../hooks/useHTMLValidator';
import { ValidatorScreen } from '../components/screens/ValidatorScreen';

export const HTMLValidatorScreen: React.FC = () => {
  const mutation = useHTMLValidator();
  return (
    <ValidatorScreen
      namespace="htmlValidator"
      icon={FileCode}
      accent="blue"
      mutation={mutation}
      buildVariables={(text) => ({ html: text })}
    />
  );
};

export default HTMLValidatorScreen;
