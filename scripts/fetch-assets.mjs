// Downloads every image used on the original Showit site into public/images
// and writes content/image-map.json ({ "<showit id>/<file>": "/images/<file>" }).
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const list = JSON.parse(await fs.readFile(path.join(root, 'scripts/showit-images.json'), 'utf8'));
const outDir = path.join(root, 'public/images');
await fs.mkdir(outDir, { recursive: true });

const map = {};
const used = new Set();

for (const { id } of list) {
  const [key, file] = id.split('/');
  const ext = path.extname(file).toLowerCase();
  let base = path.basename(file, path.extname(file)).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').slice(0, 40);
  let name = `${base}${ext}`;
  for (let n = 2; used.has(name); n++) name = `${base}-${n}${ext}`;
  used.add(name);

  const dest = path.join(outDir, name);
  map[id] = `/images/${name}`;
  try {
    await fs.access(dest);
    continue;
  } catch {}

  const res = await fetch(`https://static.showit.co/2400/${key}/218245/${file}`);
  if (!res.ok) {
    console.warn('skip', res.status, id);
    delete map[id];
    continue;
  }
  await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log('ok', name);
}

await fs.writeFile(path.join(root, 'content/image-map.json'), JSON.stringify(map, null, 2));
console.log(`${Object.keys(map).length} images mapped`);
