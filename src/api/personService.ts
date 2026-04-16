import api from "./axios";

const PERSONS_RESOURCE = "/persons";

export interface Person {
  id: number;
  full_name: string;
  role: string;
  management_unit: string;
  strategic_unit: string;
  organizational_unit: string;
  schedule: string;
  start_time: string;
  macro_start_schedule: string;
  end_time: string;
  macro_end_schedule: string;
  cluster: string;
  is_active: boolean;
}

export type CreatePersonRequest = Person;
export type UpdatePersonRequest = Partial<Omit<Person, "id">>;

export interface PaginatedPersons {
  total: number;
  page: number;
  size: number;
  items: Person[];
}

export const getPersons = async (
  page: number = 1,
  size: number = 10
): Promise<PaginatedPersons> => {
  const response = await api.get(PERSONS_RESOURCE, {
    params: { page, size },
  });

  return response.data;
};

export const createPerson = async (data: CreatePersonRequest): Promise<Person> => {
  const response = await api.post(PERSONS_RESOURCE, data);
  return response.data;
};


export const updatePerson = async (
  id: number,
  data: UpdatePersonRequest
): Promise<Person> => {
  const response = await api.put(`${PERSONS_RESOURCE}/${id}`, data);
  return response.data;
};


export const updatePersonStatus = async (
  id: number,
  isActive: boolean
): Promise<Person> => {
  const response = await api.patch(`${PERSONS_RESOURCE}/${id}/status`, null, {
    params: { is_active: isActive },
  });

  return response.data;
};