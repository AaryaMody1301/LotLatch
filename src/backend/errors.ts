import type { BackendCode } from '../shared/contracts';

// Provider messages/bodies are deliberately never transported or logged.
export class BackendFault extends Error {
  readonly code: BackendCode;
  readonly retryAfterMs?: number;
  constructor(code: BackendCode, retryAfterMs?: number) {
    super(code);
    this.code = code;
    this.retryAfterMs = retryAfterMs;
  }
}
