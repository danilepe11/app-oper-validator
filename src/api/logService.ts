import api from "./axios";

export interface MealLog {
  id: number;
  person_id: number;
  date: string;
  check_time: string;
}

export interface MealLogResponse {
  total: number;
  page: number;
  size: number;
  items: MealLog[];
}

export const getLogCount = async (date: string) => {
  const response = await api.get("/logs/count", {
    params: { date },
  });

  return response.data;
};

export const getLogs = async (
  page: number = 1,
  size: number = 20,
  date?: string,
  person_id?: string
) => {
  const params: any = { page, size };

  if (date) params.date = date;
  if (person_id) params.person_id = person_id;

  const response = await api.get<MealLogResponse>("/meal-logs", {
    params,
  });

  return response.data;
};