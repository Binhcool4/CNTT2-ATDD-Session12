import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listBookings, createBooking, cancelBooking, BookingError } from './booking-service.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      if (!body.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new BookingError('Dữ liệu JSON không hợp lệ.', 400));
      }
    });
    req.on('error', reject);
  });
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
    const pathname = url.pathname;

    try {
      if (req.method === 'GET' && pathname === '/') {
        const html = fs.readFileSync(path.join(PUBLIC_DIR, 'index.html'), 'utf-8');
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      }

      if (req.method === 'GET' && pathname === '/api/bookings') {
        sendJson(res, 200, { bookings: listBookings() });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/bookings') {
        const body = await readJsonBody(req);
        const booking = createBooking(body);
        sendJson(res, 201, { booking });
        return;
      }

      const cancelMatch = pathname.match(/^\/api\/bookings\/([^/]+)\/cancel$/);
      if (req.method === 'POST' && cancelMatch) {
        const booking = cancelBooking(decodeURIComponent(cancelMatch[1]));
        sendJson(res, 200, { booking });
        return;
      }

      sendJson(res, 404, { error: 'Không tìm thấy đường dẫn.' });
    } catch (err) {
      if (err instanceof BookingError) {
        sendJson(res, err.statusCode, { error: err.message });
        return;
      }
      sendJson(res, 500, { error: 'Lỗi máy chủ nội bộ.' });
    }
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT ?? 3000);
  createServer().listen(port, () => {
    console.log(`Room Booking App is running at http://localhost:${port}`);
  });
}
