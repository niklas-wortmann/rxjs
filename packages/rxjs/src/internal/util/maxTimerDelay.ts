/**
 * Maximum delay supported by `setTimeout` and `setInterval` in JavaScript runtimes.
 * Delays larger than this overflow and may fire immediately (commonly clamped to ~1ms).
 *
 * @see https://github.com/ReactiveX/rxjs/issues/7602
 */
export const MAX_TIMER_DELAY = 2147483647;
