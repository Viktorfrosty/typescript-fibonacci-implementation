/**
 * Represents the performance metric data structure for a single benchmark run.
 */
interface BenchmarkResult {
    inputPosition: number;
    calculatedValue: number;
    elapsedTimeMs: string;
}

/**
 * Core execution class responsible for managing Fibonacci calculations,
 * keeping track of benchmark histories, and simulating async configuration steps.
 */
class FibonacciRunner {
    // List (Array) requirement: Used to store history logs dynamically
    private benchmarkHistory: Array<BenchmarkResult> = [];
    private isInitialized: boolean = false;

    constructor() {
        console.log("[System] FibonacciRunner instance created successfully.");
    }

    /**
     * Asynchronous function requirement.
     * Simulates fetching environment or safety configurations from an external source.
     */
    public async initializeRunnerAsync(): Promise<void> {
        console.log("[Async] Fetching execution guard parameters from virtual configuration file...");
        
        // Artificial delay using a Promise to demonstrate true async/await behavior
        await new Promise((resolve) => setTimeout(resolve, 1200));
        
        this.isInitialized = true;
        console.log("[Async] Initialization complete. Security rules loaded into memory.");
    }

    /**
     * Recursion requirement.
     * Computes the mathematical Fibonacci sequence using standard linear stack recursion.
     * 
     * @param n - The targeted position index within the sequence.
     * @throws Error if the index configuration violates boundary limits.
     */
    public calculateRecursive(n: number): number {
        // Exception handling requirement: Throwing errors on invalid or dangerous values
        if (n < 0) {
            throw new Error(`Invalid Input Error: Received n = ${n}. Positions cannot be negative numbers.`);
        }
        if (n > 45) {
            throw new Error(`Stack Safeguard Error: Value n = ${n} exceeds safety limits to prevent terminal freeze.`);
        }

        // Base cases
        if (n === 0) return 0;
        if (n === 1) return 1;

        // Recursive case
        return this.calculateRecursive(n - 1) + this.calculateRecursive(n - 2);
    }

    /**
     * Executes the target operation, tracks metrics, and saves the output to the history list.
     * 
     * @param n - The position index to calculate and log.
     */
    public runSingleBenchmark(n: number): void {
        if (!this.isInitialized) {
            console.error("[Error] Cannot run benchmark. System is uninitialized.");
            return;
        }

        // Terminal output requirement
        console.log(`\n-> Computing Fibonacci position index: ${n}`);
        
        const startTime = performance.now();
        const resultValue = this.calculateRecursive(n);
        const endTime = performance.now();
        
        const totalDuration = (endTime - startTime).toFixed(4);

        // Organizing output data into a structural object
        const evaluationMetric: BenchmarkResult = {
            inputPosition: n,
            calculatedValue: resultValue,
            elapsedTimeMs: totalDuration
        };

        // Saving the structured object into the list
        this.benchmarkHistory.push(evaluationMetric);
        
        console.log(`   Result Value: ${resultValue}`);
        console.log(`   Execution Time: ${totalDuration} ms`);
    }

    /**
     * Iterates through the stored list records and dumps a summary directly to the console.
     */
    public printHistoricalSummary(): void {
        console.log("\n==================================================");
        console.log("       FINAL BENCHMARK HISTORICAL LOG SUMMARY       ");
        console.log("==================================================");
        
        if (this.benchmarkHistory.length === 0) {
            console.log("No execution history items found in the tracking list.");
            return;
        }

        // Iterating across the internal tracking list
        this.benchmarkHistory.forEach((record, index) => {
            console.log(`Run #${index + 1} | Position: ${record.inputPosition} | Value: ${record.calculatedValue} | Latency: ${record.elapsedTimeMs} ms`);
        });
        
        console.log("==================================================\n");
    }
}

/**
 * Main application execution entry point handling orchestration and error boundaries.
 */
async function main() {
    console.log("=== Launching Comprehensive TypeScript Evaluation Sandbox ===");
    
    // Creating the engine instance using the custom class structure
    const processor = new FibonacciRunner();

    // Handling the asynchronous initialization flow safely via await
    await processor.initializeRunnerAsync();

    // Standard run verification phase
    processor.runSingleBenchmark(5);
    processor.runSingleBenchmark(12);
    processor.runSingleBenchmark(25);

    // Exception handling requirement: Demonstrating handling thrown errors via try/catch
    console.log("\n[Test] Attempting intentional error passing to verify exception handling architecture...");
    try {
        processor.runSingleBenchmark(-5); // This will deliberately trigger the negative position check
    } catch (error: any) {
        console.log(`[Caught Exception Success] Catch Block Intercepted: -> ${error.message}`);
    }

    try {
        processor.runSingleBenchmark(50); // This will deliberately trigger the upper bound safety check
    } catch (error: any) {
        console.log(`[Caught Exception Success] Catch Block Intercepted: -> ${error.message}`);
    }

    // Final analytical output pass utilizing stored list data
    processor.printHistoricalSummary();
    
    console.log("=== Sandbox execution completed successfully. ===");
}

// Fire the orchestration execution pipeline
main();