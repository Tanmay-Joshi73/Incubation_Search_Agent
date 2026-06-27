import { DocumentOutput } from "../utls/DocumentBuilder.js";
export class AnalyzeAgent{
    
    
    async analye(Document:DocumentOutput[]){
        if(Document.length==0){
            throw new Error("Document is empty")
        }



    }

}