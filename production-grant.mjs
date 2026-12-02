/* Classifarr - Copyright (C) 2024-2026 Classifarr Contributors - GPL-3.0 */

import { createHash } from 'node:crypto';
import { rehearsalRepositoryId, requireCheck } from './registry.mjs';

const maxAgeMs = 60 * 60 * 1000;
const observedGrant = Object.freeze({
  schema: 'classifarr.ghcr-rehearsal-grant.v1',
  source: 'https://github.com/users/cloudbyday90/packages/container/classifarr/settings',
  package: 'ghcr.io/cloudbyday90/classifarr',
  sourceRepositoryId: '1118329568',
  rehearsalRepositoryId,
  reviewedBy: '56266760',
  visibility: 'public',
  inheritsFromSource: true,
});

/** Bound the manually reviewed provider evidence to this workflow's checked-out bytes. */
export function verifyProductionGrant(review, workflowBytes, now = Date.now()) {
  const observedAt = Date.parse(review?.observedAt);
  const grant = review?.actionsAccess?.[0];
  requireCheck(review && Object.keys(review).length === Object.keys(observedGrant).length + 3
    && Object.entries(observedGrant).every(([field, value]) => review[field] === value)
    && Array.isArray(review.actionsAccess) && review.actionsAccess.length === 1 && grant
    && Object.keys(grant).length === 2 && grant.repositoryId === observedGrant.sourceRepositoryId && grant.role === 'admin'
    && Buffer.isBuffer(workflowBytes) && review.workflowSha256 === createHash('sha256').update(workflowBytes).digest('hex'),
  'The production package review did not match the authorized rehearsal.');
  requireCheck(Number.isSafeInteger(now) && Number.isFinite(observedAt) && new Date(observedAt).toISOString() === review.observedAt
    && observedAt <= now && now - observedAt < maxAgeMs, 'The production package review is stale or invalid.');
  return review.observedAt;
}
