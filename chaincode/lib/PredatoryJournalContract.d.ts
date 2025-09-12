import { Context, Contract } from "fabric-contract-api";
export declare class PredatoryJournalContract extends Contract {
    constructor();
    proposeJournal(ctx: Context, id: string, name: string, publisher: string, country: string, date: string): Promise<void>;
    getJournal(ctx: Context, id: string): Promise<string>;
    getAllJournals(ctx: Context): Promise<string>;
    voteJournal(ctx: Context, id: string, vote: string): Promise<void>;
}
