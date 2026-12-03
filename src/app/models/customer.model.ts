export interface Customer {
  id?: string | number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  newsletter: boolean;
  isVIP?: boolean;
}
