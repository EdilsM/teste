export type CadastroFormValues = {
    nome: string
    email: string
    telefone: string
    senha: string
    confirmarSenha: string
}
export type CadastroFormErrors = Partial<
Record<keyof CadastroFormValues, string>>