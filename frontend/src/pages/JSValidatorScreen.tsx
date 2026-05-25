import React from 'react';
import { FileCode } from 'lucide-react';
import { useJSValidator } from '../hooks/useJSValidator';
import { ValidatorScreen } from '../components/screens/ValidatorScreen';

export const JSValidatorScreen: React.FC = () => {
  const mutation = useJSValidator();
  return (
    <ValidatorScreen
      namespace="jsValidator"
      icon={FileCode}
      accent="yellow"
      mutation={mutation}
      buildVariables={(text) => ({ javascript: text })}
    />
  );
};

export default JSValidatorScreen;
