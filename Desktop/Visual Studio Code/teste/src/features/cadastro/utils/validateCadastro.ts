import type {
  CadastroFormErrors,
  CadastroFormValues,
} from '../types/cadastro.types';

export function validateCadastro(
  values: CadastroFormValues,
): CadastroFormErrors {
  const errors: CadastroFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Informe o seu nome.';
  }

  if (!values.email.trim()) {
    errors.email = 'Informe o seu e-mail.';
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = 'Informe um e-mail válido.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Informe o seu telefone.';
  }
  return errors;
}