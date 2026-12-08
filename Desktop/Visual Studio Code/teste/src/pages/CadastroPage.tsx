import PageContainer from "../components/layout/PageContainer";
import CadastroForm from "../features/cadastro/components/CadastroForm";

export default function CadastroPage(){
    return (
        <PageContainer
            title="Criar Conta"
            subtitle="Preencha os dados abaixo para efectuar o seu cadastro."
            >
                <CadastroForm />

        </PageContainer>
    )
}