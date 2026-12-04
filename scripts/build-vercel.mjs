import { copyFile, mkdir, writeFile } from 'node:fs/promises';

const output = new URL('../.vercel/output/', import.meta.url);
await mkdir(new URL('static/', output), { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js']) {
  await copyFile(
    new URL('../frontend/' + file, import.meta.url),
    new URL('static/' + file, output)
  );
}
await writeFile(new URL('config.json', output), '{"version":3}\n');
