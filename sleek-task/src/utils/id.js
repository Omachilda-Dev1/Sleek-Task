let counter = Date.now();

export function generateId(prefix = 'id') {
  counter += 1;
  return `${prefix}_${Math.random().toString(36).slice(2, 7)}${counter.toString(36)}`;
}

export function formatTaskNumber(number) {
  return `ST-${String(number).padStart(3, '0')}`;
}

/** Revision letter from a count of saved edits: 0 → A, 1 → B … 25 → Z, 26 → AA. */
export function revisionLetter(edits) {
  let n = edits;
  let s = '';
  do {
    s = String.fromCharCode(65 + (n % 26)) + s;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return s;
}
