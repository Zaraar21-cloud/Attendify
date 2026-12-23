import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

const src = readFileSync(new URL('./lib/engine.ts', import.meta.url), 'utf8')
  .replace('"./types"', JSON.stringify(new URL('./lib/types.ts', import.meta.url).href));
const { bunkBuffer, classesNeededForTarget } = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(src)));
test('targets agree with brute force at and between whole-class boundaries', () => {
  for (const p of [65, 70, 72.5, 75, 80, 85, 90, 100]) {
    for (let t = 1; t <= 60; t++) for (let a = 0; a <= t; a++) {
      let skip = 0, need = 0;
      while (100*a >= p*(t+skip+1)) skip++;
      if (p === 100 && a < t) need = -1;
      else while (100*(a+need) < p*(t+need)) need++;
      assert.equal(bunkBuffer(a,t,p), skip);
      assert.equal(classesNeededForTarget(a,t,p), need);
    }
  }
});
