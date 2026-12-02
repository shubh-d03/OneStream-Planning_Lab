import { chapter as day01 } from './modules/m01/d01.js';
import { chapter as day02 } from './modules/m01/d02.js';
import { chapter as day03 } from './modules/m01/d03.js';
import { chapter as day04 } from './modules/m01/d04.js';
import { chapter as day05 } from './modules/m01/d05.js';
import { chapter as day06 } from './modules/m02/d06.js';
import { chapter as day07 } from './modules/m02/d07.js';
import { chapter as day08 } from './modules/m02/d08.js';
import { chapter as day09 } from './modules/m02/d09.js';
import { chapter as day10 } from './modules/m02/d10.js';
import { chapter as day11 } from './modules/m03/d11.js';
import { chapter as day12 } from './modules/m03/d12.js';
import { chapter as day13 } from './modules/m03/d13.js';
import { chapter as day14 } from './modules/m03/d14.js';
import { chapter as day15 } from './modules/m03/d15.js';
import { chapter as day16 } from './modules/m04/d16.js';
import { chapter as day17 } from './modules/m04/d17.js';
import { chapter as day18 } from './modules/m04/d18.js';
import { chapter as day19 } from './modules/m04/d19.js';
import { chapter as day20 } from './modules/m04/d20.js';
import { chapter as day21 } from './modules/m05/d21.js';
import { chapter as day22 } from './modules/m05/d22.js';
import { chapter as day23 } from './modules/m05/d23.js';
import { chapter as day24 } from './modules/m05/d24.js';
import { chapter as day25 } from './modules/m05/d25.js';
import { chapter as day26 } from './modules/m06/d26.js';
import { chapter as day27 } from './modules/m06/d27.js';
import { chapter as day28 } from './modules/m06/d28.js';
import { chapter as day29 } from './modules/m06/d29.js';
import { chapter as day30 } from './modules/m06/d30.js';

export const lessons = new Map([day01, day02, day03, day04, day05, day06, day07, day08, day09, day10,
  day11, day12, day13, day14, day15, day16, day17, day18, day19, day20,
  day21, day22, day23, day24, day25, day26, day27, day28, day29, day30]
  .map(chapter => [chapter.id, chapter]));

export const exerciseItems = exercise => [
  ...exercise.steps.filter(step => typeof step === 'object').map(step => ({ id: step.id, label: step.text })),
  ...exercise.checklist,
];
