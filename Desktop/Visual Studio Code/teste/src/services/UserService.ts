import type { CadastroFormValues } from "../features/cadastro/types/cadastro.types";
import { API_URL } from "./api";

export async function getUSers() {

}

export async function createUser(data: CadastroFormValues) {
    try {
        const response = await fetch(`${API_URL}/user`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
    


return await response.json();
    } catch (error) {
        throw new Error("Erro ao cadastrar utilizador");
    }
}