export class NeuralLedgerEngine {
    ledger: any[];
    metrics: {totalAssetValue: number, netCashFlow: number, resonanceYield: number};

    constructor() {
        this.ledger = [];
        this.metrics = {
            totalAssetValue: 0,
            netCashFlow: 0,
            resonanceYield: 0
        };
    }

    logTransaction(type: string, magnitude: number, assetClass: string) {
        this.ledger.push({ type, magnitude, assetClass, timestamp: Date.now() });
        if (type === 'INFLOW') {
            this.metrics.totalAssetValue += magnitude;
            this.metrics.netCashFlow += magnitude;
        } else if (type === 'OUTFLOW') {
            this.metrics.totalAssetValue -= magnitude;
            this.metrics.netCashFlow -= magnitude;
        } else if (type === 'REROUTE') {
            this.metrics.resonanceYield += magnitude * 0.1;
        }
        
        // Push update to window globals or local dispatch
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('ledger_updated', { detail: this.metrics }));
        }
    }

    getMetrics() {
        return this.metrics;
    }
}

export class PloutronicAutopoieticRouter {
    ledger: NeuralLedgerEngine;
    activeInterventions: any[];

    constructor(ledgerEngine: NeuralLedgerEngine) {
        this.ledger = ledgerEngine;
        this.activeInterventions = [];
    }

    analyzeRegionalPerformance(region: string, dropPercentage: number) {
        const magnitude = dropPercentage * this.ledger.getMetrics().totalAssetValue;
        this.activeInterventions.push({ region, dropPercentage, timestamp: Date.now(), msg: `Simulated ${dropPercentage}% drop in ${region}` });
        
        // Autopoietically trigger an inflow or reroute
        this.ledger.logTransaction('REROUTE', magnitude, 'protective_allocation');

        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('router_intervention', { detail: this.activeInterventions }));
        }
    }
}
