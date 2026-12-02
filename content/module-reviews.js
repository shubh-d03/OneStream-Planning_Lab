import { moduleOneReview } from './modules/m01/review.js';
import { moduleTwoReview } from './modules/m02/review.js';
import { moduleThreeReview } from './modules/m03/review.js';
import { moduleFourReview } from './modules/m04/review.js';
import { moduleFiveReview } from './modules/m05/review.js';
import { moduleSixReview } from './modules/m06/review.js';

export const moduleReviews = new Map([
  ['m01', moduleOneReview], ['m02', moduleTwoReview], ['m03', moduleThreeReview], ['m04', moduleFourReview], ['m05', moduleFiveReview],
  ['m06', moduleSixReview],
]);
