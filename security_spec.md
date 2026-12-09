# Security Specification & Payload-First Security

## 1. Data Invariants

1. **Identity Ownership**: Every document in `/submissions/{submissionId}` MUST have `request.auth != null` and `ownerId == request.auth.uid`, isolating each user's workspace and submission history.
2. **Form Type Coupling**: When `formType == 'FM-CM-001'`, `cmData` MUST be a valid map and `mcData` MUST NOT be set. When `formType == 'FM-MC-001'`, `mcData` MUST be a valid map and `cmData` MUST NOT be set.
3. **Immutability**: `ownerId`, `formType`, and `createdAt` are immutable after creation.
4. **Temporal Integrity**: `createdAt` on create and `updatedAt` on create/update must equal `request.time` or be a timestamp within 24 hours of `request.time`.
5. **PII Isolation & Query Enforcement**: `ownerEmail` is treated as PII; `get` and `list` operations on `/submissions/{submissionId}` are strictly restricted to `resource.data.ownerId == request.auth.uid`.
6. **Path & Volumetric Bounds**: All document IDs (`submissionId`) must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` chars. Every string field and array field has strict explicit size bounds.
