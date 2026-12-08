import type {
  CadastroFormErrors,
  CadastroFormValues,
} from '../types/cadastro.types';

export function validateCadastro(
  values: CadastroFormValues,
): CadastroFormErrors {
  const errors: CadastroFormErrors = {};

  if (!values.nome.trim()) {
    errors.nome = 'Informe o seu nome.';
  }

  if (!values.email.trim()) {
    errors.email = 'Informe o seu e-mail.';
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = 'Informe um e-mail válido.';
  }

  if (!values.telefone.trim()) {
    errors.telefone = 'Informe o seu telefone.';
  }

  if (values.senha.length < 8) {
    errors.senha = 'A senha deve ter pelo menos 8 caracteres.';
  }

  if (!values.confirmarSenha) {
    errors.confirmarSenha = 'Confirme a sua senha.';
  } else if (values.confirmarSenha !== values.senha) {
    errors.confirmarSenha = 'As senhas não coincidem.';
  }

  return errors;
}