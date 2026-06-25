type SearchResult = {
    title: string;
    url: string;
    content: string;
    score: number;
};
export declare class Search {
    search(prompt: string): Promise<{
        error: string;
        CleanedResponse?: never;
        prompt?: never;
    } | {
        CleanedResponse: SearchResult[];
        prompt: string;
        error?: never;
    }>;
}
export {};
//# sourceMappingURL=Searchagent.d.ts.map