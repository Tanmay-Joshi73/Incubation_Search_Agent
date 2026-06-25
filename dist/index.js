import express from "express";
import { configDotenv } from "dotenv";
configDotenv();
import { PromptAgent } from "./Agents/PromptAgent.js";
import { Search } from "./Agents/Searchagent.js";
const app = express();
const PORT = process.env.PORT || 3000;
const promptAgent = new PromptAgent();
const searchAgent = new Search();
app.use(express.json());
app.post("/api/query", async (req, res) => {
    try {
        const { userQury } = req.body;
        const DetailedPrompt = await promptAgent.userPrompt(userQury);
        const { AgentPrompt } = { ...DetailedPrompt };
        const searchResult = await searchAgent.search(AgentPrompt);
        console.log(searchResult);
    }
    catch (err) {
        console.log(err);
    }
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map