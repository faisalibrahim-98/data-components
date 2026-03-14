export interface FormValidationError {
  message: string;
  outOfDate: boolean;
  values: unknown[];
  errorFields: {
    name: (string | number)[];
    errors: string[];
  }[];
}
