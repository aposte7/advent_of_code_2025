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
	let cuntZero: number = 0;
	let temp: number = 0;
	console.log(currPosition);
	for (let i: number = 0; i < lines.length; i++) {
		const line = lines[i] ?? '';
		const dir: string = line.slice(0, 1);
		const val: number = parseInt(line.slice(1));

		if (dir === 'L') {
			temp = (currPosition - val) % 100;

			if (temp < 0) {
				currPosition = 100 + temp;
			} else if (temp >= 100) {
				currPosition = temp - 100;
			} else {
				currPosition = temp;
			}

			if (currPosition === 0) {
				cuntZero += 1;
			}
		} else if (dir === 'R') {
			temp = (currPosition + val) % 100;

			if (temp < 0) {
				currPosition = 100 - temp;
			} else if (temp >= 100) {
				currPosition = temp - 100;
			} else {
				currPosition = temp;
			}

			if (currPosition === 0) {
				cuntZero += 1;
			}
		}
		// console.log(val, dir, currPosition);
	}
	console.log('----------------------------------------------/n');
	console.log('Zero Count: ', cuntZero);
} catch (err) {
	console.error(err);
}
