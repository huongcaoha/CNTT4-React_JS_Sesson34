export interface Student {
  id: string;
  name: string;
  age: number;
  gender: 'Nam' | 'Nữ';
  birthday?: string;
  hometown?: string;
  address?: string;
}

export interface Action {
  type: string;
  payload: Student;
}

export interface ErrorForm {
  id: string,
  name: string,
  age: string,
  gender: string,
  birthday: string,
  hometown: string,
  address: string
}
