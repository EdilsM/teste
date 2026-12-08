import { useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Stack } from '@mui/material';

import AppButton from '../../../components/common/AppButton';
import FormInput from '../../../components/common/FormInput';

import type {
  CadastroFormErrors,
  CadastroFormValues,
} from '../types/cadastro.types';

import { validateCadastro } from '../utils/validateCadastro';
import { createUser } from '../../../services/UserService';

const initialValues: CadastroFormValues = {
  name: '',
  email: '',
  phone: '',
};

export default function CadastroForm() {
  const [values, setValues] = useState<CadastroFormValues>(initialValues);
  const [errors, setErrors] = useState<CadastroFormErrors>({});
  const [success, setSuccess] = useState(false);

  function handleChange(
    field: keyof CadastroFormValues,
    value: string,
  ): void {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));

    setErrors({});
    setSuccess(false);
  }

  async function handleSubmit(
    event: React.FormEvent,
  ): Promise<void> {
    event.preventDefault();

    const validationErrors = validateCadastro(values);

    setErrors(validationErrors);
    setSuccess(false);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // A chamada à API será adicionada aqui.
    try{
      await createUser(values);
    } catch {
      return;
    }
    // Este exemplo apenas valida os dados na interface.

    setSuccess(true);
    setValues({ ...initialValues });
  }

  return (
    <form onSubmit={handleSubmit}>
      {success && (
        <Alert severity="success">
          Dados validos com sucesso!
        </Alert>
      )}

      <FormInput
        name="name  "
        label="Nome completo"
        autoComplete="name"
        value={values.name}
        onChange={(event) =>
          handleChange('name', event.target.value)
        }
        errorMessage={errors.name}
      />

      <FormInput
        name="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={(event) =>
          handleChange('email', event.target.value)
        }
        errorMessage={errors.email}
      />

      <FormInput
        name="telefone"
        label="Telefone"
        type="tel"
        autoComplete="tel"
        placeholder="+244 9XX XXX XXX"
        value={values.phone}
        onChange={(event) =>
          handleChange('phone', event.target.value)
        }
        errorMessage={errors.phone}
      />

      <AppButton type="submit" fullWidth>
        Criar conta
      </AppButton>
    </form>
  );
}