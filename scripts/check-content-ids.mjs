import { validateContentIds } from './content-ids.mjs';

const ids = await validateContentIds(new URL('../src/content/', import.meta.url));
console.log(`ID konten valid: ${ids.size} entri, unik secara global.`);
