# Performance Testing

## Overview

Performance testing was implemented with k6 to evaluate DemoBlaze under different load conditions and identify risks to availability and response behavior.

## Scope

- Smoke testing
- Load testing
- Spike testing
- Soak testing
- HTTP request validation
- Performance thresholds and metrics

## Testing Approach

Each test type focuses on a different performance risk:

- Smoke testing validates that the application works under a minimal load.
- Load testing measures behavior under a sustained expected load.
- Spike testing evaluates the application during sudden increases in traffic.
- Soak testing checks stability during prolonged execution.

## Test Scripts

| Test | Location |
|---|---|
| Smoke test | [k6/tests/smokeTest.js](k6/tests/smokeTest.js) |
| Load test | [k6/tests/loadTest.js](k6/tests/loadTest.js) |
| Spike test | [k6/tests/spikeTest.js](k6/tests/spikeTest.js) |
| Soak test | [k6/tests/soakTest.js](k6/tests/soakTest.js) |
| Smoke test summary | [k6/results/smoke-summary.json](k6/results/smoke-summary.json) |
| Soak test summary | [k6/results/soak-summary.json](k6/results/soak-summary.json) |
| Repeat soak summary | [k6/results/soak-summary-repeat.json](k6/results/soak-summary-repeat.json) |
| Spike test summary | [k6/results/spike-summary.json](k6/results/spike-summary.json) |

## Recorded Soak Test Runs

The two saved soak summaries provide a record of different executions:

| Run | HTTP 200 checks | Reported p95 response time | Recorded p95 threshold status |
|---|---:|---:|---|
| [Soak run](k6/results/soak-summary.json) | 685 passed, 0 failed | 1,154.8 ms | Passed |
| [Repeat soak run](k6/results/soak-summary-repeat.json) | 697 passed, 0 failed | 380.4 ms | Failed |

**Validation note:** The recorded p95 threshold statuses do not agree with the reported p95 values and the current `p(95)<1000` threshold. Treat these JSON files as historical run artifacts, not verified pass/fail evidence; rerun the test and regenerate the summaries before using the threshold results as a conclusion.

## Running the Tests

```powershell
cd PerformanceTesting/k6
k6 run tests/smokeTest.js
k6 run tests/loadTest.js
k6 run tests/spikeTest.js
k6 run tests/soakTest.js
```

## Key Metrics

Performance tests evaluate response times and HTTP outcomes using k6 checks and thresholds.

## Tools

- k6
- JavaScript
- DemoBlaze API

---

[Back to the main README](../README.md)
