import { api } from "./api";
import type {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "../types/category";

export const categoriesService = {
  async list(): Promise<Category[]> {
    const { data } = await api.get<Category[]>("/categories/");
    return data;
  },

  async create(payload: CategoryCreate): Promise<Category> {
    const { data } = await api.post<Category>("/categories/", payload);
    return data;
  },

  async update(id: number, payload: CategoryUpdate): Promise<Category> {
    const { data } = await api.put<Category>(`/categories/${id}`, payload);
    return data;
  },

  async remove(id: number): Promise<void> {
    await api.delete(`/categories/${id}`);
  },
};
