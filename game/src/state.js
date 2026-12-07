// The game's memory: where you are, what you carry, what you have done.
// Old Tom's dialogue reads these flags, so he remembers your night.
export const SCENE_SHORE = 'shore';
export const SCENE_COTTAGE = 'cottage';
export const SCENE_LAMP = 'lamp';

export const ITEM_KEY = 'key';
export const ITEM_OIL = 'oil';
export const ITEM_CLOTH = 'cloth';
export const ITEM_DIARY = 'diary';
export const ITEM_STRIKER = 'striker';

export const ITEM_NAMES = {
  [ITEM_KEY]: 'Brass key',
  [ITEM_OIL]: 'Oil can',
  [ITEM_CLOTH]: 'Soft cloth',
  [ITEM_DIARY]: "Marlow's diary",
  [ITEM_STRIKER]: 'Flint striker',
};

/** A fresh night: nothing found, nobody met, the lamp still dark. */
export function createState() {
  return {
    scene: SCENE_SHORE,
    started: false,
    won: false,
    clicks: 0,
    startedAt: 0,
    selectedItem: null,
    inventory: [],
    flags: {
      metTom: false,
      keyHint: false,
      keyTaken: false,
      cottageOpen: false,
      oilTaken: false,
      clothTaken: false,
      diaryRead: false,
      cabinetOpen: false,
      strikerTaken: false,
      lampOiled: false,
      lensClean: false,
      crankTurns: 0,
      gullFed: false,
    },
  };
}

/** True once the lamp is oiled, its lens is clean and the crank has had three turns. */
export function lampReady(state) {
  return state.flags.lampOiled && state.flags.lensClean && state.flags.crankTurns >= 3;
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function addItem(state, item) {
  if (!hasItem(state, item)) state.inventory.push(item);
}

export function removeItem(state, item) {
  state.inventory = state.inventory.filter((held) => held !== item);
}
