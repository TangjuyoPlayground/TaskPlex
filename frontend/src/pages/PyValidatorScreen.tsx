import React from 'react';
import { FileCode } from 'lucide-react';
import { usePyValidator } from '../hooks/usePyValidator';
import { ValidatorScreen } from '../components/screens/ValidatorScreen';

export const PyValidatorScreen: React.FC = () => {
  const mutation = usePyValidator();
  return (
    <ValidatorScreen
      namespace="pyValidator"
      icon={FileCode}
      accent="blue"
      mutation={mutation}
      buildVariables={(text) => ({ python: text })}
    />
  );
};

export default PyValidatorScreen;
