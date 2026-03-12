type LimitOptions = {
  max: number;
  windowMs: number;
};

export class RateLimiter {
  private readonly max: number;
  private readonly windowMs: number;
  private readonly events = new Map<string, number[]>();

  constructor(options: LimitOptions) {
    this.max = options.max;
    this.windowMs = options.windowMs;
  }

  allow(key: string) {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    const existing = this.events.get(key) ?? [];
    const recent = existing.filter((timestamp) => timestamp >= windowStart);

    if (recent.length >= this.max) {
      this.events.set(key, recent);
      return false;
    }

    recent.push(now);
    this.events.set(key, recent);
    return true;
  }
}
