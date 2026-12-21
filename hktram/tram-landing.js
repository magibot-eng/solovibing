/* Inputs are native buttons. Board is requested only by a trusted user click, including
   the trusted click produced by native Space/Enter. No game import before that click. */
const landing = document.querySelector('#tram-landing');
const gameMenu = document.querySelector('body > main');
const routePicks = [...gameMenu.querySelectorAll('input[name=direction]')];
const board = gameMenu.querySelector('button');
let started = false;
let direction = 'east';
window.showTramLanding = () => {
  window.tramAutoBoard = false;
  landing.hidden = false;
  document.body.classList.add('tram-landing-visible');
  window.scrollTo(0, 0);
  landing.querySelector('[data-tram-route="' + direction + '"]').focus({preventScroll:true});
};
function showGameMenu() {
  landing.hidden = true;
  document.body.classList.remove('tram-landing-visible');
  gameMenu.hidden = false;
  window.scrollTo(0, 0);
  gameMenu.focus({preventScroll:true});
}
function unlockAudio() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = window.tramLandingAudio ??= new AC({latencyHint:'playback'});
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  } catch { /* Audio must never gate movement. */ }
}
landing.addEventListener('click', event => {
  const target = event.target.closest('button[data-tram-route]');
  if (!event.isTrusted || !target || landing.hidden) return;
  window.soloMetrics?.('ride_select',target.dataset.tramRoute);
  startRoute(target.dataset.tramRoute)
});
function startRoute(value){
  direction=value;
  routePicks[Number(direction === 'west')].checked = true;
  window.labels();
  unlockAudio();
  window.tramAutoBoard = true;
  showGameMenu();
  if (started) {
    if (window.failed) { location.reload(); return; }
    window.tramChooseRoute?.().catch(window.rideError);
    return;
  }
  started = true;
  window.stage('Opening tram…');
  import('./ride.js?v=3122-funnel1').catch(window.rideError);
}
window.tramReverse = west => startRoute(west?'east':'west');
addEventListener('visibilitychange', () => {
  if (!document.hidden && window.tramAutoBoard && !board.disabled && !window.failed && landing.hidden) board.click();
});

if(matchMedia('(pointer: coarse)').matches)document.querySelector('#deck-intro').textContent='Ride on'
