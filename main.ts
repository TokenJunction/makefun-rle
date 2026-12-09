'use strict';
// Fastest RLE — make.fun entry.
// Reads /input/<id>.in (raw bytes) and writes /output/<id>.out:
// one line "length value" per maximal run, each ending with LF.
const fs = require('node:fs');

const dir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const file = fs.readdirSync(dir)[0];
const buf = fs.readFileSync(dir + '/' + file);
const n = buf.length;

// decimal text of every byte value, written three bytes wide and advanced by
// its real length, so the hot loop needs no branch per value.
const VAL = Buffer.allocUnsafe(256 * 3);
const VLEN = new Uint8Array(256);
for (let v = 0; v < 256; v++) {
  const s = '' + v;
  VLEN[v] = s.length;
  for (let k = 0; k < s.length; k++) VAL[v * 3 + k] = s.charCodeAt(k);
}

const out = Buffer.allocUnsafe(n * 6 + 64);
let p = 0;

const u32 = (buf.byteOffset & 3) === 0 && n >= 4096 ? new Uint32Array(buf.buffer, buf.byteOffset, n >>> 2) : null;
const wordLimit = n >>> 2;

let i = 0;
while (i < n) {
  const v = buf[i];
  let j = i + 1;
  if (u32 !== null) {
    // a short byte compare first: most runs are short, and a word scan after
    // eight equal bytes pays for itself on the long ones.
    const probe = i + 9 < n ? i + 9 : n;
    while (j < probe && buf[j] === v) j++;
    if (j === probe && j < n) {
      const w = (v | (v << 8) | (v << 16) | (v << 24)) >>> 0;
      while ((j & 3) !== 0 && j < n && buf[j] === v) j++;
      if (j < n && (j & 3) === 0) {
        let k = j >>> 2;
        while (k < wordLimit && u32[k] === w) k++;
        j = k << 2;
        if (j > n) j = n;
      }
    }
  }
  while (j < n && buf[j] === v) j++;

  const run = j - i;
  if (run < 10) {
    out[p++] = 48 + run;
  } else if (run < 100) {
    out[p++] = 48 + ((run / 10) | 0);
    out[p++] = 48 + (run % 10);
  } else {
    let k = p;
    let r = run;
    while (r >= 10) {
      out[k++] = 48 + (r % 10);
      r = (r / 10) | 0;
    }
    out[k++] = 48 + r;
    for (let a = p, b = k - 1; a < b; a++, b--) {
      const t = out[a];
      out[a] = out[b];
      out[b] = t;
    }
    p = k;
  }
  out[p++] = 32;
  const q = v * 3;
  out[p] = VAL[q];
  out[p + 1] = VAL[q + 1];
  out[p + 2] = VAL[q + 2];
  p += VLEN[v];
  out[p++] = 10;
  i = j;
}

fs.writeFileSync(outDir + '/' + file.slice(0, -3) + '.out', out.subarray(0, p));
