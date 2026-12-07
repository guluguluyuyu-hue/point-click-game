// Boot and the one wiring: the title screen starts the night, clicks go to the
// story, the story's answers go to the dialogue bar, and the win screen ends it.
//
// ?shot=shore|title|lamp|win stages that scene instead of starting the game,
// paints it twice and sets window.__shotReady for a screenshot.
import { createState } from './state.js';
import { handleHotspot, hintFor } from './story.js';
import { createRenderer } from './render.js';
import { playSound } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const state = createState();
const renderer = createRenderer({
  sceneEl: document.getElementById('scene'),
  hotspotsEl: document.getElementById('hotspots'),
  tipEl: document.getElementById('cursor-tip'),
  faceEl: document.getElementById('speaker-face'),
  nameEl: document.getElementById('speaker-name'),
  lineEl: document.getElementById('dialogue-line'),
  inventoryEl: document.getElementById('inventory'),
  statusEl: document.getElementById('status'),
});

const titleScreen = document.getElementById('title-screen');
const winScreen = document.getElementById('win-screen');
const winStats = document.getElementById('win-stats');
const beginButton = document.getElementById('begin-button');
const againButton = document.getElementById('again-button');
const hintButton = document.getElementById('hint-button');
const hotspotsEl = document.getElementById('hotspots');

function formatTime() {
  const seconds = Math.max(0, Math.round((Date.now() - state.startedAt) / 1000));
  const minutes = Math.floor(seconds / 60);
  return minutes > 0 ? `${minutes} min ${seconds % 60} s` : `${seconds} s`;
}

function showWin() {
  winStats.textContent = `Lit in ${state.clicks} clicks and ${formatTime()} — the ship is safe, and Grey Gull Rock has a keeper again.`;
  winScreen.hidden = false;
}

function startNight() {
  state.started = true;
  state.startedAt = Date.now();
  titleScreen.hidden = true;
  renderer.say('keeper', 'Dusk on Grey Gull Rock. The lamp is dark, Marlow is gone, and a ship is sounding its horn in the fog. Time to get to work.');
  playSound('talk');
}

function onSelectItem(item) {
  state.selectedItem = state.selectedItem === item ? null : item;
  renderer.drawInventory(state, onSelectItem);
  if (state.selectedItem) playSound('step');
}

function onHotspot(id) {
  if (!state.started || state.won) return;
  state.clicks += 1;
  const answer = handleHotspot(state, id);
  if (answer.scene) state.scene = answer.scene;
  renderer.say(answer.speaker, answer.line);
  if (answer.sound) playSound(answer.sound);
  renderer.drawAll(state, onSelectItem);
  if (answer.won) showWin();
}

hotspotsEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-hotspot]');
  if (button) onHotspot(button.dataset.hotspot);
});

hintButton.addEventListener('click', () => {
  if (!state.started) return;
  const hint = hintFor(state);
  renderer.say(hint.speaker, hint.line);
  playSound('talk');
});

beginButton.addEventListener('click', startNight);
againButton.addEventListener('click', () => window.location.reload());

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.selectedItem) {
    state.selectedItem = null;
    renderer.drawInventory(state, onSelectItem);
  }
  if (event.key === 'Enter' && !state.started && !titleScreen.hidden) startNight();
});

if (shot) {
  const staged = stageShot(shot, state);
  titleScreen.hidden = shot !== 'title';
  renderer.drawAll(state, onSelectItem);
  renderer.say(staged.speaker, staged.line);
  if (shot === 'win') showWin();
  let painted = 0;
  (function paint() {
    renderer.drawScene(state);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  })();
} else {
  renderer.drawAll(state, onSelectItem);
  renderer.say('narrator', 'Click a glowing spot to look, take, talk or use.');
}
