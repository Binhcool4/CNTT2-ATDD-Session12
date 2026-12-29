import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_DATA_PATH = path.resolve(__dirname, '..', 'data', 'bookings.json');

export function readBookings(dataPath = DEFAULT_DATA_PATH) {
  if (!fs.existsSync(dataPath)) {
    return [];
  }
  const raw = fs.readFileSync(dataPath, 'utf-8').trim();
  if (!raw) {
    return [];
  }
  return JSON.parse(raw);
}

export function writeBookings(bookings, dataPath = DEFAULT_DATA_PATH) {
  const dir = path.dirname(dataPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dataPath, JSON.stringify(bookings, null, 2) + '\n', 'utf-8');
}
