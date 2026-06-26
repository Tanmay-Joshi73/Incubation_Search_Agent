import { TavilyClient } from "tavily";
import { Tavilyclient } from "../Services/tavily.js";

export type SearchResult={
    title:string,
    url:string,
    content:string,
    score:number
}
type SearchResultOutput={
    Result:SearchResult[]
    OptimizedPrompt:string
}

export class Search{
    async search(prompt:string):Promise<any>{
        if(prompt.length===0){
            return {error:"Prompt is not provided"}
        }
            //Raw Result
    const response=await Tavilyclient.search(prompt, {
    searchDepth: "advanced",
    maxResults: 10
})
   //Clearning the Response

   const CleanedResponse:SearchResult[]=(response.results || []).map((element:any)=>({
    
       title:element.title,
       content:element.content,
       url:element.url,
       score:element.score
   }))
   console.log('Cleaned Responce is this ',CleanedResponse)
      return{
        CleanedResponse,
        prompt
      }

    }
}