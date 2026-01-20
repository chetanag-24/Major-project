const searchAgent = require('./searchAgent');
const retrievalAgent = require('./retrievalAgent');
const summarizationAgent = require('./summarizationAgent');
const citationAgent = require('./citationAgent');
const verificationAgent = require('./verificationAgent');

class Orchestrator {
    constructor() {
        this.agents = [
            searchAgent,
            retrievalAgent,
            summarizationAgent,
            citationAgent,
            verificationAgent
        ];
    }

    async runWorkflow(initialData, updateStatusCallback) {
        let currentData = { ...initialData };

        for (const agent of this.agents) {
            updateStatusCallback(agent.name, 'processing');
            console.log(`--- Starting ${agent.name} ---`);

            try {
                currentData = await agent.process(currentData);
                updateStatusCallback(agent.name, 'completed');
            } catch (error) {
                console.error(`Error in ${agent.name}:`, error);
                updateStatusCallback(agent.name, 'failed');
                throw error;
            }
        }

        return currentData;
    }
}

module.exports = new Orchestrator();
