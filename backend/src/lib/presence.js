export class Presence {
  #connections = new Map();

  connect(userId, socketId) {
    const key = String(userId);
    if (!this.#connections.has(key)) this.#connections.set(key, new Set());
    this.#connections.get(key).add(socketId);
  }

  disconnect(userId, socketId) {
    const key = String(userId);
    const active = this.#connections.get(key);
    if (!active) return;
    active.delete(socketId);
    if (!active.size) this.#connections.delete(key);
  }

  sockets(userId) {
    return [...(this.#connections.get(String(userId)) ?? [])];
  }

  users() {
    return [...this.#connections.keys()];
  }
}
