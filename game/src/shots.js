// The screenshot scenes behind ?shot=shore|title|lamp|win. Each one sets the real
// game state to a moment a player can truly reach, then the main loop paints it —
// so every screenshot is a real render of the game's own code, same seed, same frame.
import { ITEM_CLOTH, ITEM_KEY, ITEM_OIL, ITEM_STRIKER, SCENE_LAMP, SCENE_SHORE, addItem } from './state.js';

/**
 * Set `state` to the named scene and return the dialogue to show over it.
 * Unknown names stage the shore, the cover shot.
 */
export function stageShot(name, state) {
  if (name === 'title') {
    return { speaker: 'narrator', line: 'Click a glowing spot to look, take, talk or use.' };
  }
  if (name === 'lamp') {
    state.scene = SCENE_LAMP;
    state.started = true;
    state.flags.cottageOpen = true;
    state.flags.oilTaken = true;
    state.flags.clothTaken = true;
    state.flags.diaryRead = true;
    state.flags.cabinetOpen = true;
    state.flags.strikerTaken = true;
    state.flags.lampOiled = true;
    state.flags.lensClean = true;
    state.flags.crankTurns = 3;
    addItem(state, ITEM_OIL);
    addItem(state, ITEM_CLOTH);
    addItem(state, ITEM_STRIKER);
    state.selectedItem = ITEM_STRIKER;
    return { speaker: 'keeper', line: 'Everything is ready. Strike the flint — pick the striker in your satchel, then click the lamp.' };
  }
  if (name === 'win') {
    state.scene = SCENE_LAMP;
    state.started = true;
    state.won = true;
    state.clicks = 23;
    state.startedAt = Date.now() - 3 * 60 * 1000 - 42000;
    state.flags.cottageOpen = true;
    state.flags.oilTaken = true;
    state.flags.clothTaken = true;
    state.flags.diaryRead = true;
    state.flags.cabinetOpen = true;
    state.flags.strikerTaken = true;
    state.flags.lampOiled = true;
    state.flags.lensClean = true;
    state.flags.crankTurns = 3;
    addItem(state, ITEM_OIL);
    addItem(state, ITEM_CLOTH);
    addItem(state, ITEM_STRIKER);
    return { speaker: 'keeper', line: 'The flint sparks — once, twice — and the lamp catches with a soft whoomph. Light pours out over the sea like sunrise arriving early.' };
  }
  state.scene = SCENE_SHORE;
  state.started = true;
  state.flags.metTom = true;
  state.flags.keyHint = true;
  state.flags.keyTaken = true;
  addItem(state, ITEM_KEY);
  addItem(state, ITEM_CLOTH);
  return { speaker: 'tom', line: 'The cottage door’s locked, and Marlow always kept the key under the mat. Lazy old gull, that man. Go on — the ship won’t wait for the fog to lift.' };
}
