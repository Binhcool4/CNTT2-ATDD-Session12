import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createBooking, listBookings } from '../src/booking-service.js';

function createTempDataPath() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'booking-test-'));
  const filePath = path.join(dir, 'bookings.json');
  fs.writeFileSync(filePath, '[]\n', 'utf-8');
  return filePath;
}

test('createBooking saves a new booking with status booked', () => {
  const dataPath = createTempDataPath();
  const booking = createBooking(
    {
      roomName: 'Phòng A',
      bookedBy: 'Nguyễn An',
      startTime: '2026-12-30T10:00:00.000Z',
      endTime: '2026-12-30T11:00:00.000Z'
    },
    { dataPath, now: new Date('2026-12-29T01:00:00.000Z') }
  );

  assert.equal(booking.status, 'booked');
  assert.equal(booking.roomName, 'Phòng A');

  const all = listBookings(dataPath);
  assert.equal(all.length, 1);
  assert.equal(all[0].id, booking.id);
});

test('createBooking rejects when endTime is before or equal to startTime', () => {
  const dataPath = createTempDataPath();
  assert.throws(
    () =>
      createBooking(
        {
          roomName: 'Phòng A',
          bookedBy: 'Nguyễn An',
          startTime: '2026-12-30T11:00:00.000Z',
          endTime: '2026-12-30T10:00:00.000Z'
        },
        { dataPath }
      ),
    /Giờ kết thúc phải sau giờ bắt đầu/
  );
});
