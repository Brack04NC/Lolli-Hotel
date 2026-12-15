const pressableControls = '.button, .drone-mobile-call, .header-actions summary, .standard-search button, .premium-film-toggle, .gallery-control, .photo-trigger';
let pressedControl;
let pressedPointer;

function clearTouchPress() {
  pressedControl?.removeAttribute('data-touch-pressed');
  pressedControl = undefined;
  pressedPointer = undefined;
}

document.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.pointerType !== 'touch') return;
  const control = event.target.closest(pressableControls);
  if (!control || control.matches(':disabled, [aria-disabled="true"]')) return;
  clearTouchPress();
  pressedControl = control;
  pressedPointer = event.pointerId;
  control.setAttribute('data-touch-pressed', '');
}, { passive: true });

function releaseTouchPress(event) {
  if (event.pointerId === pressedPointer) clearTouchPress();
}

document.addEventListener('pointerup', releaseTouchPress, { capture: true, passive: true });
document.addEventListener('pointercancel', releaseTouchPress, { capture: true, passive: true });
window.addEventListener('blur', clearTouchPress);
