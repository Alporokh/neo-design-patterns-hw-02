import { IUserData } from "../core/interfaces";

export class User implements IUserData {
  constructor(
    public email: string,
    public phone: string,
    public deviceToken: string
  ) {}
}
