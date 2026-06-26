"use client";

import { useEffect, useState } from "react";


type ProjectApi = {
    nome: string;
    descricao: string;
    emProgresso: boolean;
    imagens: {
        nomeImagem: string;
        url: string;
        descricao: string;
    }[];
    url: string;
};

type Imagens = {
    nomeImagem: string;
    descricao: string
    url: string
}[] 

function normalizarProjeto(projeto: ProjectApi) {
    const nome = projeto.nome
    const descricao = projeto.descricao
    const emProgresso = projeto.emProgresso
    const imagens = projeto.imagens
    const url = projeto.url

    return {
        nome,
        descricao,
        emProgresso,
        imagens,
        url
    };
}

export function useProjetos() {
    const [projetos, setProjetos] = useState<ProjectApi[]>([]);

    useEffect(() => {
        const buscarProjetos = async () => {
            try {
                const response = await fetch("/api/projetos");

                if (!response.ok) {
                    throw new Error(`Erro ao buscar projetos: ${response.status}`);
                }

                const data = await response.json();
                console.log("Dados recebidos da API:", data);
                const projetosNormalizados = Array.isArray(data)
                    ? data.map(normalizarProjeto).filter((projeto): projeto is ProjectApi => projeto !== null)
                    : [];

                setProjetos(projetosNormalizados);
            } catch (error) {
                console.error("Erro ao buscar projetos:", error);
            }
        };

        void buscarProjetos();
    }, []);

    return projetos;
}
