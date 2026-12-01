import type { AuditEvent } from "./types.js";

export interface AuditSink {
  write(event: AuditEvent): Promise<void>;
}

/** Safe default sink: records metadata only; never records tool arguments or secrets. */
export class InMemoryAuditSink implements AuditSink {
  readonly events: AuditEvent[] = [];
  async write(event: AuditEvent): Promise<void> {
    this.events.push({ ...event });
  }
}
