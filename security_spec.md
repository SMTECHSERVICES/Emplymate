# Security Specification

## Data Invariants
- Each Candidate must have a status.
- Only Admins and Recruiters can read all candidates.
- Users can only read their own profile.

## The "Dirty Dozen" Payloads (Examples)
1. { "name": "Hack", "email": "h@h.com", "primarySkill": "JS", "status": "New", "isVerified": true } -> Reject "Ghost Field"
2. { "name": 123, ... } -> Reject wrong type

## Security Rules Draft Plan
1. Global Match All (Deny)
2. Helpers (isSignedIn, isValidId, isValidUser, etc)
3. Match /users/{userId}
4. Match /candidates/{candidateId} (and so on)
