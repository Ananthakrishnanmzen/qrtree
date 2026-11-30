import { kallukettyMangoData } from './kalluketty-mango/data.js';
import MangoLifecycleAnim from './kalluketty-mango/MangoLifecycleAnim.jsx';

import { vietnamEarlyJackData } from './vietnam-early-jack/data.js';
import VietnamJackLifecycleAnim from './vietnam-early-jack/VietnamJackLifecycleAnim.jsx';

import { mangosteenData } from './mangosteen/data.js';
import MangosteenLifecycleAnim from './mangosteen/MangosteenLifecycleAnim.jsx';

import { redLadyPapayaData } from './red-lady-papaya/data.js';
import PapayaLifecycleAnim from './red-lady-papaya/PapayaLifecycleAnim.jsx';

import { gooseberryNelliData } from './gooseberry-nelli/data.js';
import GooseberryLifecycleAnim from './gooseberry-nelli/GooseberryLifecycleAnim.jsx';

import { cashewData } from './cashew/data.js';
import CashewLifecycleAnim from './cashew/CashewLifecycleAnim.jsx';

import { breadfruitData } from './breadfruit-kadachakka/data.js';
import BreadfruitLifecycleAnim from './breadfruit-kadachakka/BreadfruitLifecycleAnim.jsx';

import { guavaPeraData } from './guava-pera/data.js';
import GuavaLifecycleAnim from './guava-pera/GuavaLifecycleAnim.jsx';

import { durianData } from './durian/data.js';
import DurianLifecycleAnim from './durian/DurianLifecycleAnim.jsx';

import { abiuData } from './abiu/data.js';
import AbiuLifecycleAnim from './abiu/AbiuLifecycleAnim.jsx';

import { miracleFruitData } from './miracle-fruit/data.js';
import MiracleFruitLifecycleAnim from './miracle-fruit/MiracleFruitLifecycleAnim.jsx';

/**
 * Central Campus Flora Registry (11 documented species).
 * To add another campus plant:
 * 1. Create a self-contained folder under `src/plants/<plant-slug>/` with `data.js` and its animation component.
 * 2. Import both above and add a single entry to `PLANTS_REGISTRY`.
 */
export const PLANTS_REGISTRY = {
  [kallukettyMangoData.slug]: {
    ...kallukettyMangoData,
    AnimationComponent: MangoLifecycleAnim,
  },
  [vietnamEarlyJackData.slug]: {
    ...vietnamEarlyJackData,
    AnimationComponent: VietnamJackLifecycleAnim,
  },
  [mangosteenData.slug]: {
    ...mangosteenData,
    AnimationComponent: MangosteenLifecycleAnim,
  },
  [redLadyPapayaData.slug]: {
    ...redLadyPapayaData,
    AnimationComponent: PapayaLifecycleAnim,
  },
  [gooseberryNelliData.slug]: {
    ...gooseberryNelliData,
    AnimationComponent: GooseberryLifecycleAnim,
  },
  [cashewData.slug]: {
    ...cashewData,
    AnimationComponent: CashewLifecycleAnim,
  },
  [breadfruitData.slug]: {
    ...breadfruitData,
    AnimationComponent: BreadfruitLifecycleAnim,
  },
  [guavaPeraData.slug]: {
    ...guavaPeraData,
    AnimationComponent: GuavaLifecycleAnim,
  },
  [durianData.slug]: {
    ...durianData,
    AnimationComponent: DurianLifecycleAnim,
  },
  [abiuData.slug]: {
    ...abiuData,
    AnimationComponent: AbiuLifecycleAnim,
  },
  [miracleFruitData.slug]: {
    ...miracleFruitData,
    AnimationComponent: MiracleFruitLifecycleAnim,
  },
};

export const PLANTS_LIST = Object.values(PLANTS_REGISTRY);
