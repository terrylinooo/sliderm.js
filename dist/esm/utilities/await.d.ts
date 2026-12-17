export type Timer = ReturnType<typeof setTimeout>;
/**
 * Make sure all DOM have rendered already, then execute the callback function.
 *
 * @param callback The callback function.
 * @param duration The time to wait. (millisecond)
 * @return Timer ID
 */
export declare function queue(callback: () => void, duration?: number): Timer;
/**
 * Loop an execution of the callback function.
 *
 * @param callback The callback function.
 * @param duration The time to wait. (millisecond)
 * @return Timer ID
 */
export declare function repeat(callback: () => void, duration?: number): Timer;
/**
 * Cancel the setTnerval and setTimeout executions.
 *
 * @param timerId The timer ID
 */
export declare function stop(timerId?: Timer): void;
