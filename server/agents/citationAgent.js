const Agent = require('./Agent');

class CitationAgent extends Agent {
    constructor() {
        super('Citation Agent', 'Extracts and formats references');
    }

    async process(data) {
        this.log('Formatting citations...');

        await new Promise(resolve => setTimeout(resolve, 1500));

        const references = data.retrievedPapers.map(paper =>
            `${paper.title}. (${paper.year}). ${paper.source}.`
        );

        this.log(`Formatted ${references.length} references`);

        return {
            ...data,
            references
        };
    }
}

module.exports = new CitationAgent();
