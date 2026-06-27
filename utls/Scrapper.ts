import  { Readability } from'@mozilla/readability'
import { convert } from "html-to-text";
import { JSDOM } from "jsdom";
import axios from 'axios';
import { resolveObjectURL } from 'buffer';
type ScrappeResult={
    title:string,
    content:string,
    length:number,
    excerpt:string,
    byline:string,
    dir:string,
    siteName:string,
    lang:string
}
export class Scrapper{
 async ExtractPageInfo(url:string):Promise<any>{
   const requestResult = await axios.get(url, {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/137.0.0.0 Safari/537.36",
    Accept:
      "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
  },
  timeout: 15000,
});
    const responseText=requestResult.data;
   const ScrappeResult= this.PageScrape(url,responseText)
    return ScrappeResult
 }


    async PageScrape(url:string,html:string):Promise<ScrappeResult | null > {
        try{
   const dom = new JSDOM(html, {
      url: url,
      contentType: "text/html",
    });

    const document = dom.window.document;

    // Optional: Clean unwanted elements first
    const unwantedElements = document.querySelectorAll(
      "script, style, noscript, iframe, footer, header, nav, .advertisement, .sidebar, .menu"
    );
    unwantedElements.forEach((element) => element.remove());

    // Use Readability to extract article content
    const reader = new Readability(document);
    const article = reader.parse();
    const text = convert(article?.content ?? "", {
    wordwrap: false,
    selectors: [
        {
            selector: "img",
            format: "skip"
        }
    ]
});

    if (!article) {
      throw new Error("Failed to scrape");
    }
   
return {
      title: article.title || "",
      content: text || "",
      length: article.length || 0,
      excerpt: article.excerpt || "",
      byline: article.byline || "",
      dir: article.dir || "",
      siteName: article.siteName || "",
      lang: article.lang || "",
    };

    }
        
            catch(err){
                console.log(err)
                return null
            }
            
    }
}