import dotenv from "dotenv";
dotenv.config();

const secret = process.env.ACCESS_TOKEN_SECRET as string;
const saltSecret = process.env.BCRPTY_SALT as string;
if (!secret && !saltSecret) {
    throw new Error("ACCESS_TOKEN_SECRET is not set");
}
export {secret, saltSecret};