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

export type Viewer = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  admin: boolean;
};
export type Entry = {
  id: number;
  owner: string;
  title: import("../catalog/titles").Title;
  status: "planned" | "watched";
};
