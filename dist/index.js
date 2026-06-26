import express from "express";
import { configDotenv } from "dotenv";
configDotenv();
import { PromptAgent } from "./Agents/PromptAgent.js";
import { Search } from "./Agents/Searchagent.js";
import { DocumentBuilder } from "./utls/DocumentBuilder.js";
const app = express();
const PORT = process.env.PORT || 3000;
const promptAgent = new PromptAgent();
const searchAgent = new Search();
const document = new DocumentBuilder();
app.use(express.json());
app.post("/api/query", async (req, res) => {
    try {
        const { userQury } = req.body;
        const DetailedPrompt = await promptAgent.userPrompt(userQury);
        const { AgentPrompt } = { ...DetailedPrompt };
        const searchResult = await searchAgent.search(AgentPrompt);
        const Documents = await document.createDocument(searchResult.CleanedResponse);
        // console.log(Documents)
        res.send(Documents);
    }
    catch (err) {
        console.log(err);
    }
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map