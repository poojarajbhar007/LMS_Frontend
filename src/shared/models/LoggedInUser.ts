export interface LoggedInUser {
  userId: string,
  name: string,
  emailId: string,
  token: string,
  isLoggedIn: boolean,
  role: string,
};