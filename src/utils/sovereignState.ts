import { getAccessToken } from '../auth';
import { uploadTelemetryReport } from './googleDrive';

const PHI = 1.61803398875;
const SYMMETRY_THRESHOLD = 0.45;
const NONSENSE_PIVOTS = ["Wet rust.", "Cold slate.", "Crushed glass."];

// Browser-level SHA-256 SHA generator
async function generateHexHash(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export interface TelemetryPacket {
  sequence_id: number;
  timestamp_utc_ms: number;
  origin_domain: 'WITHIN' | 'WITHOUT' | 'Z-CORE';
  operational_layer: string;
  state_metrics: any;
  prev_block_signature: string;
  block_signature: string;
}

export type EngineState = 'ABSOLUTE_HOMEODYNAMIC' | 'MITIGATION_ENGAGED' | 'SELF_HEALING_RECOVERY';

type SubscriberCallback = (logs: TelemetryPacket[], latestState: EngineState) => void;

class SovereignStateController {
  private logs: TelemetryPacket[] = [];
  private engineState: EngineState = 'ABSOLUTE_HOMEODYNAMIC';
  private lastBlockHash: string = 'e746a5a2267b140fea1216bc2cbef4be27ae41e4649b934ca495991b7cbfac24'; // genesis block sha
  private eventCount: number = 0;
  private subscribers: Set<SubscriberCallback> = new Set();
  private maxLogs: number = 150;
  
  // Performance and statistics tracking
  private throughputHistory: number[] = [];
  private parityCheckCount: number = 0;

  constructor() {
    this.logs = [];
  }

  public getLogs(): TelemetryPacket[] {
    return this.logs;
  }

  public getEngineState(): EngineState {
    return this.engineState;
  }

  public getEventCount(): number {
    return this.eventCount;
  }

  public getLastBlockHash(): string {
    return this.lastBlockHash;
  }

  public getThroughputHistory(): number[] {
    return this.throughputHistory.slice(-20);
  }

  public recordThroughput(val: number) {
    this.throughputHistory.push(val);
    if (this.throughputHistory.length > 30) {
      this.throughputHistory.shift();
    }
    this.notifySubscribers();
  }

  public getParityCheckCount(): number {
    return this.parityCheckCount;
  }

  public incrementParityCheckCount() {
    this.parityCheckCount++;
    this.notifySubscribers();
  }

  public subscribe(cb: SubscriberCallback): () => void {
    this.subscribers.add(cb);
    // Initial emission immediately
    cb(this.logs, this.engineState);
    return () => {
      this.subscribers.delete(cb);
    };
  }

  private notifySubscribers() {
    this.subscribers.forEach(cb => cb(this.logs, this.engineState));
  }

  public async setEngineState(state: EngineState) {
    this.engineState = state;
    this.notifySubscribers();
    await this.writeTelemetry("WITHIN", "ENGINE_STATE_CHANGED", { next_state: state });
  }

  /**
   * Appends an audited, structured telemetry packet directly to memory.
   */
  public async writeTelemetry(
    domain: 'WITHIN' | 'WITHOUT' | 'Z-CORE', 
    layer: string, 
    metrics: any
  ): Promise<TelemetryPacket> {
    this.eventCount++;
    const timestamp = Date.now();
    const sequenceId = this.eventCount;

    const basePacket = {
      sequence_id: sequenceId,
      timestamp_utc_ms: timestamp,
      origin_domain: domain,
      operational_layer: layer,
      state_metrics: metrics,
      prev_block_signature: this.lastBlockHash
    };

    const serialized = JSON.stringify(basePacket);
    const blockSig = await generateHexHash(`${this.lastBlockHash}${serialized}`);

    const finalPacket: TelemetryPacket = {
      ...basePacket,
      block_signature: blockSig
    };

    this.lastBlockHash = blockSig;
    this.logs.push(finalPacket);

    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // Keep statistics
    this.recordThroughput(metrics.raw_payload_length || metrics.payload_length || JSON.stringify(metrics).length);

    this.notifySubscribers();
    return finalPacket;
  }

  /**
   * Calculates token repetition distributions to detect subliminal entrainment patterns.
   */
  public calculateEntropyIndex(text: string): number {
    const cleanText = text.toLowerCase().replace(/[.,]/g, "").trim();
    const tokens = cleanText.split(/\s+/).filter(t => t.length > 0);
    if (!tokens.length) return 0.0;
    
    const distribution: Record<string, number> = {};
    tokens.forEach(t => { distribution[t] = (distribution[t] || 0) + 1; });
    
    return parseFloat((1.0 - (Object.keys(distribution).length / tokens.length)).toFixed(4));
  }

  /**
   * Automated linguistic counter-measure application using the golden ratio.
   */
  public autoHarmonicFracture(text: string): string {
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const total = words.length;
    if (total < 3) return `... ${NONSENSE_PIVOTS[0]} ...`;

    const splitPoint = Math.floor(total / (PHI + 1) * PHI);
    const head = words.slice(0, splitPoint).join(" ");
    const tail = words.slice(splitPoint).join(" ");
    const pivot = NONSENSE_PIVOTS[total % NONSENSE_PIVOTS.length];
    
    return `${head} · ${pivot} | ${tail}`;
  }

  /**
   * Ingest system and perform automated checks.
   */
  public async ingestSensorMatrix(externalPayload: string): Promise<{ threatScore: number, output: string }> {
    const symmetryThreat = this.calculateEntropyIndex(externalPayload);
    
    if (symmetryThreat >= SYMMETRY_THRESHOLD) {
      await this.setEngineState('MITIGATION_ENGAGED');
      const dephasedOutput = this.autoHarmonicFracture(externalPayload);
      
      await this.writeTelemetry("WITHOUT", "BIOMETRIC_DEFENSE_TRIGGER", {
        input_threat_index: symmetryThreat,
        mitigation_action: "PHI_CAESURA_INJECTION",
        output_string: dephasedOutput,
        raw_payload_length: externalPayload.length
      });
      
      this.engineState = 'SELF_HEALING_RECOVERY';
      this.notifySubscribers();
      return { threatScore: symmetryThreat, output: dephasedOutput };
    } else {
      await this.writeTelemetry("WITHOUT", "EXTRA_SENSOR_INGRESS", {
        raw_payload_length: externalPayload.length,
        calculated_symmetry_index: symmetryThreat,
        entrainment_threshold: SYMMETRY_THRESHOLD,
        deflection_triggered: false,
        status: "PASS_THROUGH"
      });
      return { threatScore: symmetryThreat, output: externalPayload };
    }
  }

  /**
   * Forces a Google Drive daily sync push.
   */
  public async syncLogsToDrive(): Promise<boolean> {
    const token = await getAccessToken();
    if (!token) {
      console.warn('[SovereignLogCore] Daily sync was skipped: No active authenticated Google Drive token found.');
      return false;
    }

    const dateStr = new Date().toISOString().split('T')[0];
    const filename = `SovereignLogCore_Daily_Report_${dateStr}.json`;

    console.log(`[SovereignLogCore] Attempting daily push to Google Drive space: ${filename}`);
    const success = await uploadTelemetryReport(token, filename, this.logs);

    if (success) {
      localStorage.setItem('sovereign_last_drive_upload', dateStr);
      await this.writeTelemetry("WITHIN", "DAILY_SYNC_SUCCESS", {
        file_name: filename,
        records_pushed: this.logs.length,
        timestamp: Date.now()
      });
      return true;
    } else {
      await this.writeTelemetry("WITHIN", "DAILY_SYNC_FAILED", {
        reason: "Uplink transport issue",
        timestamp: Date.now()
      });
      return false;
    }
  }

  /**
   * Checks if daily push is needed and executes it.
   */
  public async checkAndExecuteDailyPush() {
    const dateStr = new Date().toISOString().split('T')[0];
    const lastUpload = localStorage.getItem('sovereign_last_drive_upload');

    if (lastUpload !== dateStr) {
      const token = await getAccessToken();
      if (token) {
        await this.syncLogsToDrive();
      }
    }
  }
}

export const sovereignState = new SovereignStateController();
