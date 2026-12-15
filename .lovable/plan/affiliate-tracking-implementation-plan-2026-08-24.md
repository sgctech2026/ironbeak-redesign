# Affiliate Tracking Implementation Plan

Implement invisible affiliate link tracking for the Iron Beak Philippines website. The system will capture affiliate codes from the URL, store them in `localStorage`, and include them in order submissions for up to 7 days.

## User Review Required

> [!IMPORTANT]
> - Affiliate tracking is completely invisible to the customer.
> - The code persists for 7 days and is not cleared after a successful order.

- **Affiliate Link Example**: `https://www.ironbeak.ph/?aff=CODE`

## Proposed Changes

### 1. Affiliate Code Capture
- **Location**: `src/routes/__root.tsx` (Root Layout)
- **Logic**:
    - On mount, check URL search parameters for `?aff=...`.
    - If found, save the code to `localStorage` under `aff_code`.
    - Save the current timestamp to `localStorage` under `aff_ts`.

### 2. Order Submission Integration
- **Location**: `src/lib/pancake-order.ts` (or `src/components/checkout/CheckoutForm.tsx`)
- **Logic**:
    - Read `aff_code` and `aff_ts` from `localStorage`.
    - Check if the code is less than 7 days old.
    - Add `aff_code` to the request body when calling the `ironbeak-pancake-order` edge function.
    - Send `null` if no valid code exists.

### 3. Type Definitions
- **Location**: `src/lib/pancake-order.ts`
- **Logic**:
    - Update `PancakeOrderPayload` type to include the optional `aff_code: string | null` field.

## Technical Details

### Storage Expiry Logic
```typescript
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
const affCode = localStorage.getItem('aff_code');
const affTs = Number(localStorage.getItem('aff_ts') || '0');
const isValid = affCode && (Date.now() - affTs < SEVEN_DAYS);
```

### Request Payload Update
The payload sent to the edge function will now include:
```json
{
  ...existingFields,
  "aff_code": "VALID_CODE" or null
}
```

No database changes or UI modifications will be made.
