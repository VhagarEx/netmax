export type LoginFields = {
  username: string;
  password: string;
};

export type RegistrationFields = LoginFields & {
  lastName: string;
  givenNames: string;
  email: string;
  passwordConfirmation: string;
};
