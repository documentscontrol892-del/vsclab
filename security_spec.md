# Security Specification & Payload-First Security

## 1. Data Invariants

1. **Workspace Isolation & Zero PII**: Every submission in the open-access lab workspace MUST use `ownerId == 'public'` and `ownerEmail == ''` so no user PII is stored or leaked, while any legacy user-scoped documents (`ownerId != 'public'`) remain strictly inaccessible.
2. **Form Type Coupling**: When `formType == 'FM-CM-001'`, `cmData` MUST be a valid map and `mcData` MUST NOT be set. When `formType == 'FM-MC-001'`, `mcData` MUST be a valid map and `cmData` MUST NOT be set.
3. **Immutability**: `ownerId`, `formType`, and `createdAt` are immutable after creation.
4. **Temporal Integrity**: `createdAt` on create and `updatedAt` on create/update must equal `request.time` or be a timestamp within 24 hours of `request.time`.
5. **Query & Update Field Hardening**: `list` enforces `resource.data.ownerId == 'public'`, and `update` enforces `affectedKeys().hasOnly(...)`.
6. **Path & Volumetric Bounds**: All document IDs (`submissionId`) must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` chars. Every string field and array field has strict explicit size bounds.
