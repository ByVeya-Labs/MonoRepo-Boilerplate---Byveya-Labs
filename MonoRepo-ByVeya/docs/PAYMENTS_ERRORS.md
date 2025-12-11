# Payment Errors and Status Codes

- `invalid_payload` 400: Missing or malformed fields
- `forbidden` 403: CSRF or origin check failed
- `invalid_signature` 400: Webhook signature validation failed
- `checkout_error` 400: Failed to create checkout session
- `portal_error` 400: Failed to create billing portal session

Handling
- Display clear messages and allow retry when safe
- Log server-side errors with sufficient context, without sensitive data
