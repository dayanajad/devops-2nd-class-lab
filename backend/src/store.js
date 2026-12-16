// A tiny JSON-file "database".
//
// Each collection is one .json file in the data folder. Reads parse the file;
// writes go to a temporary file first and are then renamed over the real one,
// so a crash mid-write never leaves a half-written (broken) file behind.
// Writes are queued one after another so two requests can't overwrite each
// other's changes.
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

export function createStore(dataDir) {
  let queue = Promise.resolve();

  const file = (name) => path.join(dataDir, `${name}.json`);

  async function read(name, fallback) {
    try {
      return JSON.parse(await readFile(file(name), 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') return structuredClone(fallback);
      throw error;
    }
  }

  async function write(name, value) {
    await mkdir(dataDir, { recursive: true });
    const target = file(name);
    const temp = `${target}.${process.pid}.tmp`;
    await writeFile(temp, `${JSON.stringify(value, null, 2)}\n`);
    await rename(temp, target);
  }

  // Read, change and save in one queued step. `change` gets the current value
  // and returns { value, result }: value is saved, result is handed back.
  function update(name, fallback, change) {
    const run = queue.then(async () => {
      const { value, result } = await change(await read(name, fallback));
      await write(name, value);
      return result;
    });
    queue = run.catch(() => {}); // keep the queue going after a failure
    return run;
  }

  return { read, update };
}
