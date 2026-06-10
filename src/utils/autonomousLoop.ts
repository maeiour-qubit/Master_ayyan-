export type Callback = () => void;

class AutonomousLoopService {
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private callbacks: Callback[] = [];
  private isRunning: boolean = false;

  start(intervalMs: number = 60000) {
    if (this.isRunning) return;
    this.isRunning = true;
    this.intervalId = setInterval(() => {
      this.callbacks.forEach(cb => cb());
    }, intervalMs);
    // Trigger immediately once on start
    this.callbacks.forEach(cb => cb());
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  toggle(intervalMs: number = 60000) {
    if (this.isRunning) {
      this.stop();
    } else {
      this.start(intervalMs);
    }
    return this.isRunning;
  }

  registerCallback(cb: Callback) {
    if (!this.callbacks.includes(cb)) {
      this.callbacks.push(cb);
    }
  }

  unregisterCallback(cb: Callback) {
    this.callbacks = this.callbacks.filter(c => c !== cb);
  }

  getStatus() {
    return this.isRunning;
  }
}

export const autonomousLoop = new AutonomousLoopService();
