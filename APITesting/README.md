# API Testing

## Overview

API testing was performed with Postman to validate DemoBlaze authentication and shopping cart workflows, including positive and negative scenarios.

## Scope

- Authentication and signup
- Login validation
- Cart cookie and user validation
- Add products to the cart
- View cart contents
- Delete individual cart items
- Clear cart contents

## Testing Approach

- Positive and negative API testing
- Request and response validation
- Dynamic test data and environment variables
- Comparison between browser network requests and Postman requests
- Troubleshooting of headers, authentication, and JSON variables

## Key Activities

- Created reusable Postman requests for authentication and cart workflows
- Used environment variables for tokens, cart IDs, and product identifiers
- Added dynamic UUID values for cart items
- Extracted cart item IDs from API responses
- Investigated unsupported media type and JSON variable substitution issues
- Documented non-standard REST patterns used by DemoBlaze

## API Challenges and Lessons Learned

- Resolved `415 Unsupported Media Type` errors by correcting the `Content-Type` configuration.
- Investigated the `/check` endpoint and identified its role in generating cart cookie tokens.
- Replaced hardcoded cart item identifiers with dynamic values extracted from responses.
- Addressed quotation-mark and variable-substitution issues in Postman request bodies.
- Observed POST requests used for cart retrieval and item deletion.

## Deliverables

| Document | Location |
|---|---|
| Postman collection | [DemoBlaze API Testing.postman_collection.json](DemoBlaze%20API%20Testing.postman_collection.json) |
| Postman environment | [DemoBlaze_Variables.postman_environment.json](DemoBlaze_Variables.postman_environment.json) |

## Tools

- Postman
- DemoBlaze API
- Chrome DevTools

---

[Back to the main README](../README.md)
