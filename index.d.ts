export interface RetryMiniOptions {
    /** Maximum retries after the initial attempt. Defaults to 3. */
    maxRetries?: number;

    /** Delay in milliseconds before the first retry, prior to jitter. Defaults to 0. */
    baseDelay?: number;

    /** Exponential delay multiplier. The delay before jitter never falls below baseDelay. Defaults to 1. */
    backoffFactor?: number;

    /** Fractional delay variation. For example, 0.5 allows ±50%. Defaults to 0. */
    jitter?: number;

    /** Receives the error and zero-based attempt number after each failure. Return false to stop retrying. */
    shouldRetry?: (error: any, attemptNumber: number) => boolean | Promise<boolean>;

    /** Receives the error and zero-based failed attempt number. Awaited before the retry delay begins. */
    onRetry?: (error: any, attemptNumber: number) => void | Promise<void>;
}

/**
 * Retry any function with optional retries, delay, backoff, and jitter (to prevent spamming).
 *
 * @param task Function to run (can be async or sync). Receives the attempt number.
 *
 * @param options Optional configuration object.
 * @param options.maxRetries Maximum retry attempts. Default is 3.
 * @param options.baseDelay Base delay in milliseconds. Default is 0.
 * @param options.backoffFactor Multiplier for exponential backoff. Default is 1.
 * @param options.jitter Fractional jitter to randomize wait time (0 = no jitter, 0.5 = ±50%). Default is 0.
 * @param options.shouldRetry Return false to stop retrying early.
 * @param options.onRetry Called before each retry attempt.
 *
 * @returns A Promise resolving to the task result, or rejecting with the last error.
 */
declare function retryMini<T>(task: (attemptNumber: number) => T | Promise<T>, options?: RetryMiniOptions): Promise<T>;

export { retryMini };
export default retryMini;
