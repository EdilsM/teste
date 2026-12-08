export type CadastroFormValues = {
    name: string
    email: string
    phone: string
}
export type CadastroFormErrors = Partial<
Record<keyof CadastroFormValues, string>>