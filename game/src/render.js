// The painter: scene, hotspots, dialogue bar and satchel, drawn from the state.
// Clicking a hotspot or a satchel slot is the whole game; everything else is paint.
import { ITEM_NAMES } from './state.js';
import { HOTSPOTS, faceSvg, itemIcon, sceneSvg } from './scenes.js';

const SPEAKER_TITLES = {
  keeper: 'YOU — THE KEEPER',
  tom: 'OLD TOM',
  gull: 'THE GULL',
  narrator: 'NARRATOR',
};

export function createRenderer(elements) {
  const { sceneEl, hotspotsEl, tipEl, faceEl, nameEl, lineEl, inventoryEl, statusEl } = elements;

  function drawScene(state) {
    sceneEl.innerHTML = sceneSvg(state, state.scene);
    hotspotsEl.innerHTML = '';
    for (const spot of HOTSPOTS[state.scene] ?? []) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotspot';
      button.style.left = `${spot.x}%`;
      button.style.top = `${spot.y}%`;
      button.style.width = `${spot.w}%`;
      button.style.height = `${spot.h}%`;
      button.setAttribute('aria-label', spot.label);
      button.dataset.hotspot = spot.id;
      button.addEventListener('mouseenter', (event) => showTip(spot.label, event));
      button.addEventListener('mousemove', (event) => showTip(spot.label, event));
      button.addEventListener('mouseleave', hideTip);
      button.addEventListener('focus', () => showTip(spot.label));
      button.addEventListener('blur', hideTip);
      hotspotsEl.append(button);
    }
  }

  function showTip(label, event) {
    tipEl.textContent = label;
    tipEl.hidden = false;
    if (event) {
      const wrap = hotspotsEl.getBoundingClientRect();
      tipEl.style.left = `${event.clientX - wrap.left}px`;
      tipEl.style.top = `${event.clientY - wrap.top}px`;
    }
  }

  function hideTip() {
    tipEl.hidden = true;
  }

  function say(speaker, line) {
    faceEl.innerHTML = faceSvg(speaker);
    nameEl.textContent = SPEAKER_TITLES[speaker] ?? 'NARRATOR';
    lineEl.textContent = line;
    statusEl.textContent = `${SPEAKER_TITLES[speaker] ?? ''}: ${line}`;
  }

  function drawInventory(state, onSelect) {
    inventoryEl.innerHTML = '';
    const slots = 6;
    for (let index = 0; index < slots; index += 1) {
      const item = state.inventory[index];
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = `inv-slot${item ? '' : ' empty'}${state.selectedItem === item ? ' selected' : ''}`;
      if (item) {
        slot.innerHTML = `${itemIcon(item)}<span class="inv-label">${ITEM_NAMES[item]}</span>`;
        slot.setAttribute('aria-label', `${ITEM_NAMES[item]} — click to select`);
        slot.addEventListener('click', () => onSelect(item));
      } else {
        slot.setAttribute('aria-label', 'Empty satchel slot');
        slot.disabled = true;
      }
      inventoryEl.append(slot);
    }
  }

  /** Redraw everything the state owns: scene, hotspots and satchel. */
  function drawAll(state, onSelect) {
    drawScene(state);
    drawInventory(state, onSelect);
  }

  return { drawAll, drawScene, drawInventory, say, hideTip };
}
