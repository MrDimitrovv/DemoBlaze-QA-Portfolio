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
| Test results | [k6/results/](k6/results/) |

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
