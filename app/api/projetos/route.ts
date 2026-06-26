import { NextResponse } from "next/server";

import api from "@/app/service/api";

export async function GET() {
  try {
    console.log("BASE URL:", api.defaults.baseURL);

    const response = await api.get("/projetos");

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Erro ao buscar projetos na API:", error);

    return NextResponse.json(
      { message: "Erro ao buscar projetos." },
      { status: 500 },
    );
  }
}