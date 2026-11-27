import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('public/documents');
const output = path.resolve('public/documents.json');

const allowedExtensions = new Set([
    '.pdf', '.doc', '.docx',
    '.xls', '.xlsx',
    '.ppt', '.pptx',
    '.txt', '.rtf', '.csv',
    '.zip', '.7z',
    '.png', '.jpg', '.jpeg', '.webp'
]);

async function scan(directory) {
    const result = [];
    const entries = await fs.readdir(directory, {
        withFileTypes: true
    });

    for (const entry of entries) {
        if (entry.name.startsWith('.')) continue;

        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            result.push(...await scan(fullPath));
            continue;
        }

        if (!entry.isFile()) continue;

        const extension = path.extname(entry.name).toLowerCase();

        if (!allowedExtensions.has(extension)) continue;

        const relative = path.relative(root, fullPath);
        const parts = relative.split(path.sep);
        const stat = await fs.stat(fullPath);

        result.push({
            id: parts.join('/'),
            name: entry.name,
            category: parts.length > 1
                ? parts.slice(0, -1).join(' / ')
                : 'Sonstiges',
            extension: extension.slice(1).toUpperCase(),
            size: stat.size,
            url: 'documents/' +
                parts.map(encodeURIComponent).join('/')
        });
    }

    return result;
}

await fs.mkdir(root, { recursive: true });

const documents = await scan(root);

documents.sort((a, b) =>
    a.category.localeCompare(b.category) ||
    a.name.localeCompare(b.name)
);

await fs.writeFile(
    output,
    JSON.stringify(documents, null, 2),
    'utf8'
);

console.log(`Documents indexed: ${documents.length}`);
console.log(`Manifest: ${output}`);
