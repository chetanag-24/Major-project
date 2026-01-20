class Agent {
    constructor(name, description) {
        this.name = name;
        this.description = description;
    }

    async process(data) {
        throw new Error('Process method must be implemented');
    }

    log(message) {
        console.log(`[${this.name}] ${message}`);
    }
}

module.exports = Agent;
