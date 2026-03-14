export interface FormValidationError {
  errorFields: {
    name: (string | number)[];
    errors: string[];
  }[];
}