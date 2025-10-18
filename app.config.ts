import * as dotenv from "dotenv";
import * as baseConfig from "./app.json";
const envPath = process.env.APP_ENV
  ? `.env.${process.env.APP_ENV || "development"}`
  : ".env";

dotenv.config({path: envPath, override: true});
console.log("envPath", envPath);
console.log("API", process.env.EXPO_PUBLIC_API_URL);
export default {
  ...baseConfig,
};
