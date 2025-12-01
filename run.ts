import path from 'path';
import { pathToFileURL } from 'url';

const fileArg = process.argv[2];

if (!fileArg) {
	console.error('Usage: npm start -- <file>');
	process.exit(1);
}

const fullPath = path.resolve(fileArg);

const fileUrl = pathToFileURL(fullPath).href;

import(fileUrl)
	.then(() => console.log(`Executed ${fileArg}`))
	.catch((err) => console.error(err));
