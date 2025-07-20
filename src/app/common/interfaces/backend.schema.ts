export interface ResponseSchema<T> {
  code: number;
  message: string;
  data: T;
}
