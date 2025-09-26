export type Student = {
  id: string;
  name: string;
  age: number;
  grade: string;
};

export type StudentState = {
  students: Student[];
  loading: boolean;
  error: string | null;
};
