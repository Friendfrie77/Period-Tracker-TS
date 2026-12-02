export type changePasswordReq = {
    oldPassword: string,
    newPassword: string
}
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}