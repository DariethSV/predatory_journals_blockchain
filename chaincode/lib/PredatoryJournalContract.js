"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PredatoryJournalContract = void 0;
const fabric_contract_api_1 = require("fabric-contract-api");
class PredatoryJournalContract extends fabric_contract_api_1.Contract {
    constructor() {
        // Nombre interno del contrato (opcional, pero recomendable)
        super("PredatoryJournalContract");
    }
    // Proponer una nueva revista sospechosa
    async proposeJournal(ctx, id, name, publisher, country, date) {
        const exists = await ctx.stub.getState(id);
        if (exists && exists.length > 0) {
            throw new Error(`La revista con ID ${id} ya existe`);
        }
        const journal = {
            ID: id,
            Name: name,
            Publisher: publisher,
            Country: country,
            Classification: "sospechosa",
            Date: date,
            VotesYes: 0,
            VotesNo: 0
        };
        await ctx.stub.putState(id, Buffer.from(JSON.stringify(journal)));
    }
    // Obtener una revista por ID
    async getJournal(ctx, id) {
        const data = await ctx.stub.getState(id);
        if (!data || data.length === 0) {
            throw new Error(`La revista con ID ${id} no existe`);
        }
        return data.toString();
    }
    // Listar todas las revistas en la blockchain
    async getAllJournals(ctx) {
        const iterator = await ctx.stub.getStateByRange("", "");
        const journals = [];
        while (true) {
            const res = await iterator.next();
            if (res.value && res.value.value.toString()) {
                try {
                    const strValue = res.value.value.toString();
                    journals.push(JSON.parse(strValue));
                }
                catch (err) {
                    console.error(err);
                }
            }
            if (res.done) {
                await iterator.close();
                break;
            }
        }
        return JSON.stringify(journals);
    }
    // Votar una revista
    async voteJournal(ctx, id, vote) {
        const data = await ctx.stub.getState(id);
        if (!data || data.length === 0) {
            throw new Error(`La revista con ID ${id} no existe`);
        }
        const journal = JSON.parse(data.toString());
        // Registrar el voto
        if (vote === "yes") {
            journal.VotesYes++;
        }
        else if (vote === "no") {
            journal.VotesNo++;
        }
        else {
            throw new Error("Voto inválido: debe ser 'yes' o 'no'");
        }
        // Actualizar clasificación según los votos
        const threshold = 2;
        if (journal.VotesYes >= threshold) {
            journal.Classification = "confirmada";
        }
        else if (journal.VotesNo >= threshold) {
            journal.Classification = "rechazada";
        }
        await ctx.stub.putState(id, Buffer.from(JSON.stringify(journal)));
    }
}
exports.PredatoryJournalContract = PredatoryJournalContract;
