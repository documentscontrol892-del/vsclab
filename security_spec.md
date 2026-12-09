# Security Specification & Payload-First Security TDD

## 1. Data Invariants

1. **Identity Ownership**: Every document in `/submissions/{submissionId}` MUST have `ownerId == request.auth.uid`, and `request.auth.token.email_verified == true`.
2. **Form Type Coupling**: When `formType == 'FM-CM-001'`, `cmData` MUST be a valid map and `mcData` MUST NOT be set (or be null/absent). When `formType == 'FM-MC-001'`, `mcData` MUST be a valid map and `cmData` MUST NOT be set (or be null/absent).
3. **Immutability**: `ownerId`, `formType`, and `createdAt` are immutable after creation.
4. **Temporal Integrity**: `createdAt` on create and `updatedAt` on create/update must equal `request.time` or be a timestamp within 24 hours of `request.time` (blocking forged historical/future timestamps).
5. **PII Isolation & Query Enforcement**: `ownerEmail` is treated as PII; `get` and `list` operations on `/submissions/{submissionId}` are strictly limited to `resource.data.ownerId == request.auth.uid`.
6. **Path & Volumetric Bounds**: All document IDs (`submissionId`) must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` chars. Every string field and array field has strict explicit size bounds.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)

1. **Unauthenticated Read/Write**: Create or list `/submissions` with `request.auth == null`.
2. **Unverified Email**: Create `/submissions/sub1` with `email_verified: false`.
3. **Identity Spoofing**: Create `/submissions/sub2` with `ownerId: "other-user-uid"`.
4. **Ghost Field Injection (Shadow Write)**: Create `/submissions/sub3` with extra field `isAdmin: true` or `verifiedByLab: true`.
5. **Invalid Document ID Poisoning**: Create `/submissions/invalid..id!@#` or 200-char ID.
6. **Cross-Owner Read (`get`)**: User B attempts `get` on User A's submission.
7. **Unscoped List Query**: User B executes `collection('submissions')` without `where('ownerId', '==', uidB)`.
8. **Cross-Owner Update / Delete**: User B attempts `update` or `delete` on User A's submission.
9. **Immutable Field Mutation**: User A attempts to change `ownerId`, `formType`, or `createdAt` during an `update`.
10. **Forged Timestamp**: Create or update with client-supplied past/future timestamp instead of `request.time`.
11. **Payload Poisoning / Unbounded Array**: Create `FM-CM-001` with `sampleName` > 300 chars or `mineralTests` with > 30 items or non-string first item.
12. **Form Type Mismatch**: Create `FM-CM-001` without `cmData` or with invalid `formType: "FM-XX-999"`.
