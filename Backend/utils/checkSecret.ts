import dotenv from "dotenv";
dotenv.config();

const secret = process.env.ACCESS_TOKEN_SECRET as string;
if (!secret) {
    throw new Error("ACCESS_TOKEN_SECRET is not set");
}
export default secret;