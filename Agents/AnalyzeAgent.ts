import { DocumentOutput } from "../utls/DocumentBuilder.js";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export class AnalyzeAgent {


    async analye(Document: DocumentOutput[]) {
        if (Document.length == 0) {
            throw new Error("Document is empty")
        }

        //Chucnking process
        const CompanyDocument = await this.Chucking(Document)
    }

    async Chucking(documents: DocumentOutput[]) {
        //Loor through the Document
        const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 200 })

        const allChunks = [];

        for (const document of documents) {

            const chunks = await splitter.createDocuments(
                [document.content],
                [
                    {
                       
                        title: document.title,
                        siteName: document.siteName,
                    },
                ]
            );

            allChunks.push(...chunks);
            
    }
    console.log(allChunks)
    

}

}