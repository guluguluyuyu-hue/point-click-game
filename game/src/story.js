// The story: every hotspot's answer, the puzzle chain, and Old Tom's memory.
// A click returns what the game should say and do; the state carries the rest.
// The chain, in Marlow's own order: key under the mat → cottage → oil, cloth and
// the diary (code 1897) → cabinet upstairs → striker → oil the lamp, clean the
// lens, three turns of the crank → strike the flint.
import {
  ITEM_CLOTH,
  ITEM_DIARY,
  ITEM_KEY,
  ITEM_OIL,
  ITEM_STRIKER,
  SCENE_COTTAGE,
  SCENE_LAMP,
  SCENE_SHORE,
  addItem,
  hasItem,
  lampReady,
} from './state.js';

function reply(speaker, line, extra = {}) {
  return { speaker, line, ...extra };
}

/** Old Tom remembers everything you have done. His line depends on your flags. */
export function tomLine(state) {
  const f = state.flags;
  if (state.won) return reply('tom', 'Ha! There she burns! I told Marlow the rock would find a keeper. You did it, lad — you did it.');
  if (lampReady(state)) return reply('tom', 'Oil, clean lens, crank turned? Then strike the flint and let her burn, keeper. The ship is waiting on you.');
  if (f.cabinetOpen) return reply('tom', 'Striker in hand, eh? Oil the lamp, wipe that lens, three turns of the crank — then light her.');
  if (f.diaryRead) return reply('tom', 'So you know the number now. 1897 — the year they raised her. The cabinet upstairs holds his striker. Mind the stairs, they creak something awful.');
  if (f.keyTaken) return reply('tom', 'Key in hand, good. Marlow’s diary is on the desk inside — he wrote everything down, that one. Even the combination, if you read close.');
  if (f.metTom) return reply('tom', 'The cottage door’s locked, and Marlow always kept the key under the mat. Lazy old gull, that man. Go on — the ship won’t wait for the fog to lift.');
  state.flags.metTom = true;
  state.flags.keyHint = true;
  return reply('tom', 'Well now. The new keeper. Marlow left at dawn and never said why — just “mind the light”. The lamp’s been dark all day, and there’s a ship in the fog. You’d best get inside, and quick.');
}

function gullLine(state) {
  const lines = [
    'The gull eyes your satchel, then the sea, then your satchel again. Priorities.',
    '“Kree! Kree!” Translation: the lamp is dark and the fish are laughing at you.',
    'The gull pecks at a barnacle, unimpressed by your whole situation.',
  ];
  if (state.flags.gullFed) return reply('gull', 'The gull, fed and friendly, points its beak at the lighthouse. Even the birds know where the light belongs.');
  return reply('gull', lines[state.clicks % lines.length]);
}

/** The answer to clicking hotspot `id` in the current scene. Mutates the state. */
export function handleHotspot(state, id) {
  const f = state.flags;
  const selected = state.selectedItem;

  // --- the shore ---
  if (id === 'door') {
    if (!f.cottageOpen) {
      if (selected === ITEM_KEY || hasItem(state, ITEM_KEY)) {
        f.cottageOpen = true;
        return reply('keeper', 'The brass key turns with a satisfying clunk. The cottage smells of salt, old paper and pipe smoke. In you go.', { scene: SCENE_COTTAGE, sound: 'unlock' });
      }
      return reply('keeper', 'Locked. Marlow always kept a spare key somewhere close — under the mat, if Tom is to be believed.', { sound: 'error' });
    }
    return reply('keeper', 'Back inside — the desk, the shelf, the stairs. Everything Marlow left is waiting.', { scene: SCENE_COTTAGE, sound: 'step' });
  }
  if (id === 'mat') {
    if (!f.keyTaken) {
      f.keyTaken = true;
      addItem(state, ITEM_KEY);
      return reply('keeper', 'Under the mat — the brass key, right where Marlow always left it. Some secrets hide in plain sight.', { sound: 'pickup' });
    }
    return reply('keeper', 'Just a mat now. The key is in your satchel, where it belongs.');
  }
  if (id === 'tom') return { ...tomLine(state), sound: 'talk' };
  if (id === 'gull') return { ...gullLine(state), sound: 'talk' };
  if (id === 'lighthouse') {
    if (state.won) return reply('keeper', 'The beam turns slow and sure across the water. Grey Gull Rock is awake again.');
    if (lampReady(state)) return reply('keeper', 'One strike of the flint and she’ll burn. Upstairs, keeper — the lamp is waiting.');
    return reply('keeper', 'Grey Gull Light, raised 1897. Her lamp room is dark tonight, and a ship is feeling its way through the fog. She needs her keeper.');
  }
  if (id === 'ship') {
    if (state.won) return reply('keeper', 'The ship is turning for the open sea, her lanterns winking thanks. You did that.');
    return reply('keeper', 'A ship out in the fog, sounding her horn — slow, patient, and running out of patience. The light must burn tonight.');
  }

  // --- the cottage ---
  if (id === 'diary') {
    if (!f.diaryRead) {
      f.diaryRead = true;
      addItem(state, ITEM_DIARY);
      return reply('keeper', 'Marlow’s hand, shaky on the last page: “The lamp eats oil first. The lens must be clean or the light goes nowhere. Three turns of the crank, no more, no less. The striker’s in the cabinet — the year they raised her opens it: 1897.”', { sound: 'pickup' });
    }
    return reply('keeper', '“Three turns of the crank, no more, no less.” Marlow underlined it twice. The man loved his rules.');
  }
  if (id === 'oil') {
    if (!f.oilTaken) {
      f.oilTaken = true;
      addItem(state, ITEM_OIL);
      return reply('keeper', 'The oil can — still half full, still smelling of kerosene. The lamp has been thirsty all day.', { sound: 'pickup' });
    }
    return reply('keeper', 'The shelf is bare where the oil can stood. It’s in your satchel now.');
  }
  if (id === 'cloth') {
    if (!f.clothTaken) {
      f.clothTaken = true;
      addItem(state, ITEM_CLOTH);
      return reply('keeper', 'A soft cloth, folded neat on its hook. Marlow polished that lens every single night, fog or no fog.', { sound: 'pickup' });
    }
    return reply('keeper', 'The hook is empty. The cloth is in your satchel, ready for the lens.');
  }
  if (id === 'plaque') {
    return reply('keeper', 'GREY GULL LIGHT — raised 1897. Underneath, in smaller letters: “The lamp eats, the lens sees.” 1897. That number again.');
  }
  if (id === 'fireplace') {
    return reply('keeper', 'Cold hearth, cold kettle. No fire tonight — the lamp is the only fire that matters.');
  }
  if (id === 'stairs') {
    return reply('keeper', 'Up the spiral stair, one careful step at a time. The lamp room waits at the top.', { scene: SCENE_LAMP, sound: 'step' });
  }
  if (id === 'exit') {
    return reply('keeper', 'Back out to the shore — the sea, the gulls, and Tom, still fishing like nothing is wrong.', { scene: SCENE_SHORE, sound: 'step' });
  }

  // --- the lamp room ---
  if (id === 'lamp') {
    if (state.won) return reply('keeper', 'She burns bright and steady. Keep her that way.');
    if (selected === ITEM_OIL && !f.lampOiled) {
      f.lampOiled = true;
      state.selectedItem = null;
      return reply('keeper', 'Oil glugs into the lamp’s belly. She drinks it down, and somewhere inside her, a wick wakes up.', { sound: 'oil' });
    }
    if (selected === ITEM_STRIKER && lampReady(state)) {
      state.won = true;
      state.selectedItem = null;
      return reply('keeper', 'The flint sparks — once, twice — and the lamp catches with a soft whoomph. Light pours out over the sea like sunrise arriving early.', { sound: 'win', won: true });
    }
    if (selected) return reply('keeper', 'That won’t wake the lamp. She needs oil first, then a clean lens, then the crank — and only then the flint.', { sound: 'error' });
    if (!f.lampOiled) return reply('keeper', 'The great lamp. Her belly is dry and her wick is cold. She needs oil — Marlow kept a can on the cottage shelf.');
    if (!f.lensClean) return reply('keeper', 'Oiled and waiting. But the lens is filmed with salt — the light would scatter. It needs a soft cloth.');
    if (f.crankTurns < 3) return reply('keeper', `Oiled, lens clean — but the crank has only had ${f.crankTurns} of its three turns. The gears are waiting.`);
    return reply('keeper', 'Everything is ready. Strike the flint — pick the striker in your satchel, then click the lamp.');
  }
  if (id === 'lens') {
    if (selected === ITEM_CLOTH && !f.lensClean) {
      f.lensClean = true;
      state.selectedItem = null;
      return reply('keeper', 'You wipe the lens in slow circles until the glass runs clear as a new morning. Through it, the whole sea sharpens.', { sound: 'clean' });
    }
    if (selected) return reply('keeper', 'The lens wants a soft cloth, not that. Marlow would have words about scratching his glass.', { sound: 'error' });
    if (f.lensClean) return reply('keeper', 'The lens is clean as a new morning. The light will fly true now.');
    return reply('keeper', 'The lens is filmed with salt and soot — the light would scatter and die. It needs a soft cloth, gently.');
  }
  if (id === 'crank') {
    if (f.crankTurns >= 3) return reply('keeper', 'Three turns, done. The lamp hums like a held breath.');
    f.crankTurns += 1;
    if (f.crankTurns >= 3) return reply('keeper', 'Three turns. The gears settle with a deep, satisfied clunk. She is ready.', { sound: 'crank' });
    return reply('keeper', `Turn ${f.crankTurns}… the gears grumble and the lamp shudders. ${3 - f.crankTurns} more to go.`, { sound: 'crank' });
  }
  if (id === 'cabinet') {
    if (f.cabinetOpen) {
      if (!f.strikerTaken) {
        f.strikerTaken = true;
        addItem(state, ITEM_STRIKER);
        return reply('keeper', 'Inside: Marlow’s flint striker, wrapped in oilcloth. It fits your hand like it was waiting for you.', { sound: 'pickup' });
      }
      return reply('keeper', 'The cabinet stands open and empty. The striker is in your satchel.');
    }
    if (f.diaryRead) {
      f.cabinetOpen = true;
      return reply('keeper', 'The dial turns… 1 — 8 — 9 — 7. Click. The year they raised her. Inside, wrapped in oilcloth, is Marlow’s flint striker.', { sound: 'unlock' });
    }
    return reply('keeper', 'A brass cabinet with a four-number dial. Marlow never wrote the combination down… or did he? The diary on his desk might know.', { sound: 'error' });
  }
  if (id === 'window') {
    if (state.won) return reply('keeper', 'Through the glass: the ship turning away from the rocks, safe. The beam finds her and holds her.');
    return reply('keeper', 'Through the lamp-room glass the whole bay lies below — and there, in the fog, the ship, waiting for a light that isn’t there yet.');
  }
  if (id === 'down') {
    return reply('keeper', 'Down the spiral stair, back to the cottage. The lamp room keeps its silence for now.', { scene: SCENE_COTTAGE, sound: 'step' });
  }

  return reply('keeper', 'Nothing answers. The night waits.');
}

/** A nudge for the Hint button: always the next true step, never a spoiler more. */
export function hintFor(state) {
  const f = state.flags;
  if (state.won) return reply('keeper', 'The light is lit. Enjoy it, keeper — the night is yours.');
  if (lampReady(state)) return reply('keeper', 'Hint: everything is ready. Pick the flint striker in your satchel, then click the great lamp.');
  if (f.crankTurns < 3 && f.lampOiled && f.lensClean) return reply('keeper', 'Hint: the crank has had ' + f.crankTurns + ' of its three turns. Give the wheel a click.');
  if (f.cabinetOpen && !f.strikerTaken) return reply('keeper', 'Hint: the cabinet is open — click it again and take the striker.');
  if (f.diaryRead && !f.cabinetOpen) return reply('keeper', 'Hint: the diary said 1897. The brass cabinet upstairs is waiting for that number.');
  if (!f.lampOiled || !f.lensClean) {
    if (!f.oilTaken) return reply('keeper', 'Hint: the lamp needs oil. Marlow kept a can on the cottage shelf.');
    if (!f.clothTaken) return reply('keeper', 'Hint: the lens needs a soft cloth. There is one on a hook by the cottage shelf.');
    if (!f.diaryRead) return reply('keeper', 'Hint: read Marlow’s diary on the cottage desk — it tells you the cabinet’s number.');
  }
  if (!f.cottageOpen) {
    if (!f.keyTaken) return reply('keeper', 'Hint: the cottage door is locked. Tom knows where Marlow kept the key — or just look under the mat.');
    return reply('keeper', 'Hint: the key is in your satchel. Click the cottage door to unlock it.');
  }
  return reply('keeper', 'Hint: look around the cottage — the desk, the shelf, the stairs. Marlow left everything you need.');
}
