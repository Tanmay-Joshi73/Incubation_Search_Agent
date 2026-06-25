import express from "express";
import { configDotenv } from "dotenv";
configDotenv();
import { PromptAgent } from "./Agents/PromptAgent.js";
console.log("on the root file ", process.env.OPENAI);
const app = express();
const PORT = process.env.PORT || 3000;
const promptAgent = new PromptAgent();
app.use(express.json());
app.post("/api/query", async (req, res) => {
    try {
        const { userQury } = req.body;
        const DetailedPrompt = await promptAgent.userPrompt(userQury);
        res.send(DetailedPrompt);
    }
    catch (err) {
        console.log(err);
    }
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map