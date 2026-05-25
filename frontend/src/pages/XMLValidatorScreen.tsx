import React from 'react';
import { FileCode } from 'lucide-react';
import { useXMLValidator } from '../hooks/useXMLValidator';
import { ValidatorScreen } from '../components/screens/ValidatorScreen';

export const XMLValidatorScreen: React.FC = () => {
  const mutation = useXMLValidator();
  return (
    <ValidatorScreen
      namespace="xmlValidator"
      icon={FileCode}
      accent="orange"
      mutation={mutation}
      buildVariables={(text) => ({ xml: text })}
    />
  );
};

export default XMLValidatorScreen;
