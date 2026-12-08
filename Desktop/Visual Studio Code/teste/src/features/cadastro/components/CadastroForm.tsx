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

const initialValues: CadastroFormValues = {
  nome: '',
  email: '',
  telefone: '',
  senha: '',
  confirmarSenha: '',
};

export default function CadastroForm() {
  const [values, setValues] =
    useState<CadastroFormValues>(initialValues);

  const [errors, setErrors] =
    useState<CadastroFormErrors>({});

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

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): void {
    event.preventDefault();

    const validationErrors = validateCadastro(values);

    setErrors(validationErrors);
    setSuccess(false);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // A chamada à API será adicionada aqui.
    // Este exemplo apenas valida os dados na interface.

    setSuccess(true);
    setValues({ ...initialValues });
  }

  return (
    <Stack
      component="form"
      spacing={2.5}
      onSubmit={handleSubmit}
      noValidate
    >
      {success && (
        <Alert severity="success">
          Dados validados com sucesso! Este exemplo ainda
          não guarda o cadastro.
        </Alert>
      )}

      <FormInput
        name="nome"
        label="Nome completo"
        autoComplete="name"
        value={values.nome}
        onChange={(event) =>
          handleChange('nome', event.target.value)
        }
        errorMessage={errors.nome}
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
        value={values.telefone}
        onChange={(event) =>
          handleChange('telefone', event.target.value)
        }
        errorMessage={errors.telefone}
      />

      <FormInput
        name="senha"
        label="Senha"
        type="password"
        autoComplete="new-password"
        value={values.senha}
        onChange={(event) =>
          handleChange('senha', event.target.value)
        }
        errorMessage={errors.senha}
      />

      <FormInput
        name="confirmarSenha"
        label="Confirmar senha"
        type="password"
        autoComplete="new-password"
        value={values.confirmarSenha}
        onChange={(event) =>
          handleChange('confirmarSenha', event.target.value)
        }
        errorMessage={errors.confirmarSenha}
      />

      <AppButton type="submit" fullWidth>
        Criar conta
      </AppButton>
    </Stack>
  );
}