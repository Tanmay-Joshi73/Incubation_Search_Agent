import { Tavilyclient } from "../Services/tavily.js";
export class Search {
    async search(prompt) {
        if (prompt.length === 0) {
            return { error: "Prompt is not provided" };
        }
        //Raw Result
        const response = await Tavilyclient.search(prompt, {
            searchDepth: "advanced",
            maxResults: 10
        });
        //Clearning the Response
        const CleanedResponse = (response.results || []).map((element) => ({
            title: element.title,
            content: element.content,
            url: element.url,
            score: element.score
        }));
        console.log('Cleaned Responce is this ', CleanedResponse);
        return {
            CleanedResponse,
            prompt
        };
    }
}
//# sourceMappingURL=Searchagent.js.map