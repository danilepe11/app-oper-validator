import api from "./axios";

const MEAL_AUTHORIZATIONS_RESOURCE = "/meal-authorizations";

export interface MealAuthorization {
  id: number;
  person_id: number;
  date: string;
  allowed: boolean;
  valid: boolean;
  delivery_place: string;
}

export interface MealAuthorizationFilters {
  date?: string;
  person_id?: number;
  allowed?: boolean;
}

export interface PaginatedAuthorizations {
  total: number;
  page: number;
  size: number;
  items: MealAuthorization[];
}

export const getMealAuthorizations = async (
  page: number = 1,
  size: number = 10,
  filters?: MealAuthorizationFilters
): Promise<PaginatedAuthorizations> => {
  const response = await api.get(MEAL_AUTHORIZATIONS_RESOURCE, {
    params: {
      page,
      size,
      ...filters,
    },
  });

  return response.data;
};


export const createMealAuthorization = async (
  data: Omit<MealAuthorization, "id">
): Promise<MealAuthorization> => {
  const response = await api.post(MEAL_AUTHORIZATIONS_RESOURCE, data);
  return response.data;
};


export const updateMealAuthorization = async (
  id: number,
  data: Omit<MealAuthorization, "id">
): Promise<MealAuthorization> => {
  const response = await api.put(`${MEAL_AUTHORIZATIONS_RESOURCE}/${id}`, data);
  return response.data;
};


export const deleteMealAuthorization = async (id: number): Promise<void> => {
  await api.delete(`${MEAL_AUTHORIZATIONS_RESOURCE}/${id}`);
};