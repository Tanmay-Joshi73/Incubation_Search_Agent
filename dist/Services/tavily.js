import { tavily } from "@tavily/core";
import { configDotenv } from "dotenv";
configDotenv();
const apiKey = process.env.Tavilykey;
if (!apiKey) {
    throw new Error("TAVILY_API_KEY is missing in .env");
}
export const Tavilyclient = tavily({
    apiKey,
});
//# sourceMappingURL=tavily.js.map