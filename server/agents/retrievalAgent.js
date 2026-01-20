const Agent = require('./Agent');

class RetrievalAgent extends Agent {
    constructor() {
        super('Retrieval Agent', 'Collects papers from Internet, ArXiv, and uploaded PDFs');
    }

    async process(data) {
        this.log('Retrieving papers from specified databases and uploads...');

        await new Promise(resolve => setTimeout(resolve, 3000));

        // Simulate found papers
        const papers = Array.from({ length: 5 }, (_, i) => ({
            title: `Research Paper on ${data.topic} - Vol ${i + 1}`,
            source: i % 2 === 0 ? 'ArXiv' : 'IEEE Xplore',
            year: 2020 + i
        }));

        this.log(`Retrieved ${papers.length} papers`);

        return {
            ...data,
            retrievedPapers: papers
        };
    }
}

module.exports = new RetrievalAgent();
