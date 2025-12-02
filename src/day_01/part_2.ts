import { readFile } from 'node:fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('filename', __filename);
console.log('__dirname', __dirname);

try {
	const promise = readFile(path.join(__dirname, 'input.txt'), {
		encoding: 'utf-8',
	});
	const data = await promise;
	console.log(typeof data);

	const lines: string[] = data.split(/\r?\n/);

	let currPosition: number = 50;
	let zeroCount: number = 0;

	console.log(currPosition);
	for (let i: number = 0; i < lines.length; i++) {
		const line = (lines[i] ?? '').trim();
		if (!line) continue;

		const dir: string = line.slice(0, 1);
		const val: number = parseInt(line.slice(1));

		if (dir === 'L') {
			const start = currPosition;
			const end = currPosition - val;
			zeroCount += Math.ceil(start / 100) - Math.ceil(end / 100);

			currPosition = (currPosition - val) % 100;
			if (currPosition < 0) {
				currPosition += 100;
			}
		} else if (dir === 'R') {
			zeroCount += Math.floor((currPosition + val) / 100);

			currPosition = (currPosition + val) % 100;
		}
	}
	console.log('----------------------------------------------/n');
	console.log('Zero Count: ', zeroCount);
} catch (err) {
	console.error(err);
}
