import { SearchResult } from "../Agents/Searchagent.js"
import { Scrapper } from "./Scrapper.js";
export type DocumentOutput={
    title:string,
    content:string,
    length:number,
    excerpt:string,
    byline:string,
    siteName:string,
    lang:string
}
export class DocumentBuilder{
    private scrapper=new Scrapper()

    async createDocument(searchResult:SearchResult[]):Promise<DocumentOutput[]>{
      
    const documents= [];

for (const ele of searchResult) {
    if (!ele.url) continue;

    try {
        const result = await this.scrapper.ExtractPageInfo(ele.url);

        if (result) {
            documents.push(result);
        }
    } catch (err) {
        console.error(`Failed to scrape ${ele.url}:`, err);
        continue; // Skip this URL and move on
    }
}

return documents;
    }
}