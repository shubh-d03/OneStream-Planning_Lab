import { capstoneAssessment, capstoneModes, milestones, prerequisites, rubric, validation } from '../../content/capstone.js';

export const evidenceLimit = 1600;
export const reviewerLimit = 100;
export const suggestedScore = 80;
export const rubricMaximum = rubric.reduce((total, category) => total + category.max, 0);
export const newCapstoneProject = () => ({ mode: '', evidence: {}, handover: '', review: null });

const milestoneIds = new Set(milestones.map(item => item.id));
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const bounded = (value, limit) => typeof value === 'string' && value.length <= limit;
const reviewDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;

export function validCapstoneReview(review) {
  return record(review) && bounded(review.reviewer, reviewerLimit) && review.reviewer.trim() !== '' && reviewDate(review.date) &&
    typeof review.outdated === 'boolean' &&
    record(review.scores) && Object.keys(review.scores).length === rubric.length && rubric.every(({ id, max }) =>
      Object.hasOwn(review.scores, id) && Number.isInteger(review.scores[id]) && review.scores[id] >= 0 && review.scores[id] <= max);
}

export function validateCapstoneProject(project) {
  if (project === undefined) return newCapstoneProject();
  if (!record(project) || (project.mode !== '' && !Object.hasOwn(capstoneModes, project.mode)) ||
    !bounded(project.handover, evidenceLimit) || !record(project.evidence) ||
    !Object.entries(project.evidence).every(([id, entry]) => milestoneIds.has(id) && record(entry) &&
      bounded(entry.evidence, evidenceLimit) && bounded(entry.observations, evidenceLimit)) ||
    (project.review !== null && !validCapstoneReview(project.review))) {
    throw new Error('This file contains invalid capstone progress.');
  }
  const review = project.review;
  return {
    mode: project.mode,
    evidence: Object.fromEntries(Object.entries(project.evidence).map(([id, entry]) =>
      [id, { evidence: entry.evidence, observations: entry.observations }])),
    handover: project.handover,
    review: review === null ? null : {
      reviewer: review.reviewer, date: review.date, outdated: review.outdated,
      scores: Object.fromEntries(rubric.map(({ id }) => [id, review.scores[id]])),
    },
  };
}

const countChecks = (state, group) => group.items.filter(({ id }) => state.checklists[group.id]?.[id] === true).length;

export function capstoneStatus(state) {
  const project = state.capstoneProject ?? newCapstoneProject();
  const stages = milestones.map(item => {
    const done = countChecks(state, { id: 'capstone-' + item.id, items: item.tasks });
    const hasEvidence = Boolean(project.evidence[item.id]?.evidence.trim());
    return { id: item.id, done, total: item.tasks.length, hasEvidence, complete: done === item.tasks.length && hasEvidence };
  });
  const completeCount = stages.filter(item => item.complete).length;
  const prepDone = countChecks(state, prerequisites);
  const validationDone = countChecks(state, validation);
  const browserAssessment = state.assessments[capstoneAssessment.id];
  const finalAssessment = state.assessments['d30-knowledge'];
  const handoverReady = Boolean(project.handover.trim());
  const ready = completeCount === stages.length && prepDone === prerequisites.items.length &&
    validationDone === validation.items.length && Boolean(project.mode && handoverReady && finalAssessment);
  const score = project.review ? rubric.reduce((total, { id }) => total + project.review.scores[id], 0) : null;
  return { stages, completeCount, prepDone, validationDone, handoverReady, ready, score, browserAssessment, finalAssessment };
}
