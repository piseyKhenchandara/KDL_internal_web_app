type OrderStatus = 'pending' | 'accepted' | 'completed' | 'rejected' | 'cancelled';

const store = new Map<number, OrderStatus>();
let lastOffset = 0;

export function setReactionStatus(messageId: number, status: OrderStatus) {
  store.set(messageId, status);
}

export function getReactionStatus(messageId: number): OrderStatus {
  return store.get(messageId) ?? 'pending';
}

export function getLastOffset() { return lastOffset; }
export function setLastOffset(offset: number) { lastOffset = offset; }
