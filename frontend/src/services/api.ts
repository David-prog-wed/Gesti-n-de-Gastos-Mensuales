import axios from "axios";
import type { ApiErrorShape } from "../types/api";

export const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorShape | undefined;
    if (!data) return "Error de red. Verifica conexión con el backend.";
    if (typeof data.detail === "string") return data.detail;
    if (Array.isArray(data.detail) && data.detail.length > 0) {
      const first = data.detail[0];
      if (typeof first === "object" && first?.msg) return first.msg;
    }
    return "Ocurrió un error en la API.";
  }
  return "Ocurrió un error inesperado.";
}
