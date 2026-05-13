# Security Specification for NEXUS_AI Admin

## 1. Data Invariants
- Knowledge files must belong to an authenticated user.
- Chunks must reference a valid knowledge file belonging to the same user.
- Resumes and JDs are private to the creator/owner.
- Interview sessions can only be updated with answers; full reports are usually immutable once generated.

## 2. The "Dirty Dozen" Payloads (Deny Cases)
1. Creating a `KnowledgeFile` with a `userId` different from the authenticated user.
2. Updating `createdAt` on an existing `KnowledgeFile`.
3. Reading `KnowledgeFile` docs without being signed in.
4. Deleting a `KnowledgeFile` that belongs to another user.
5. Injecting a massive string into a `chunk` ID.
6. Creating a `KnowledgeChunk` without a valid `fileId`.
7. Modifying the `matchScore` of a `JobDescription` as a regular user (if it were system-generated).
8. Listing all `resumes` in the system (blanket read).
9. Updating `userId` on a `Resume`.
10. Creating a `KnowledgeFile` with status 'indexed' directly (should start as 'pending').
11. Reading PII fields from another user's profile.
12. Bulk deleting knowledge chunks.

## 3. Test Runner (Draft)
- `test('deny cross-user write')`: expect(db.collection('resumes').add({userId: 'attacker'})).toDeny()
- `test('deny unauthenticated read')`: expect(db.collection('knowledge_files').get()).toDeny()
