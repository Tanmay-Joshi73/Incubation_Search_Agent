import OpenAI from 'openai';
import { configDotenv } from "dotenv";
configDotenv();
export const Gptclient = new OpenAI({
    apiKey: process.env.OPENAI // This is the default and can be omitted
});
//# sourceMappingURL=openai.js.map