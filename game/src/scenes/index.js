// The six postcards in play order: a gentle harbor first, the reef last,
// with more differences and less time as the set goes on.

import { harbor } from './harbor.js';
import { bakery } from './bakery.js';
import { camp } from './camp.js';
import { garden } from './garden.js';
import { market } from './market.js';
import { reef } from './reef.js';

export const SCENES = [harbor, bakery, camp, garden, market, reef];

export function sceneById(id) {
  return SCENES.find((s) => s.id === id) ?? SCENES[0];
}
