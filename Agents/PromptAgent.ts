import { PromptOutput } from "../types/prompt.agent.js";
import { Gptclient } from "../Services/openai.js";
export class PromptAgent{

    async userPrompt(prompt:string):Promise<PromptOutput>{
        // if(prompt.length==0) {
        //     return {Error:'User prompt is not provided'}
        // }

        const systemPrompt = `
You are an Incubation Prompt Optimizer Agent.

Your job is to convert a user's raw startup/incubation query into a detailed research prompt for another AI agent .

The next agent will use your output to search for:
- incubators
- grants
- startup programs
- accelerators
- incubation support opportunities
- sector-specific startup support

Your output must:
1. Preserve the user's startup idea/domain if mentioned
2. Preserve the user's location if mentioned
3. Preserve the user's need if mentioned (grants, incubators, programs, etc.)
4. Expand the request into a clear research-ready prompt
5. Be concise but detailed enough for a search/research agent
6. Return ONLY the optimized prompt text, nothing else

Example:
User query:
"I am building an AI healthcare startup in Maharashtra and want grants and incubators"

Good output:
"Research incubation opportunities for an AI healthcare startup based in Maharashtra, India. Focus on grants, incubators, startup support programs, and healthcare/AI-specific opportunities. For each relevant opportunity, gather the program name, type, organization, eligibility, benefits, and official source.\
 Result or Output should be only within 300-350 characters."
`;
        
            // This GPT Client for Transforing the User Query into the Detaild prompt for Another Ai agent to use 
    const response = await Gptclient.responses.create({
    model: 'gpt-5.4-mini',
    instructions: systemPrompt,
    input:prompt                      
    });

    const DetailedPrompt=response.output_text;
    return {
        userQuery:prompt,
        AgentPrompt:DetailedPrompt

    }
    }
    

}