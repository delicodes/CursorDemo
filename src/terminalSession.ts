export interface TerminalSession {
  id: string;
  scrollback: string[];
  connected: boolean;
}

const sessions = new Map<string, TerminalSession>();

export function createSession(id: string): TerminalSession {
  const session: TerminalSession = { id, scrollback: [], connected: true };
  sessions.set(id, session);
  return session;
}

export function appendOutput(id: string, line: string): void {
  sessions.get(id)?.scrollback.push(line);
}

export function disconnect(id: string): void {
  const session = sessions.get(id);
  if (session) session.connected = false;
}

/**
 * Reconnects a terminal session after the host wakes from sleep. Creates a
 * fresh session for the id rather than resuming the existing one.
 */
export function reconnect(id: string): TerminalSession {
  const session = createSession(id);
  session.connected = true;
  return session;
}
