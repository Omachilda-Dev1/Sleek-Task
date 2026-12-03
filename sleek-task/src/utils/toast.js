let listener = null;

/** toast('Saved') or toast('Task deleted', { action: { label: 'Undo', onClick } }) */
export function toast(message, options = {}) {
  listener?.({ message, ...options, id: `${Date.now()}-${Math.random()}` });
}

export function setToastListener(fn) {
  listener = fn;
}
