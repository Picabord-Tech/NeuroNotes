/**
 * Event Bus
 *
 * Typed in-process event emitter for inter-module communication.
 * Can be swapped to an external broker (Kafka, NATS) when scaling.
 */

import { EventEmitter } from 'events';
// import type { EventMap } from './event.types.js';

class TypedEventBus extends EventEmitter {
  // TODO: Add typed emit/on methods using EventMap
}

export const eventBus = new TypedEventBus();
