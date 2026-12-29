import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createBooking, listBookings, cancelBooking } from '../src/booking-service.js';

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

test('cancelBooking marks an upcoming booking as cancelled without deleting it', () => {
  const dataPath = createTempDataPath();
  const created = createBooking(
    {
      roomName: 'Phòng A',
      bookedBy: 'Nguyễn An',
      startTime: '2026-12-30T10:00:00.000Z',
      endTime: '2026-12-30T11:00:00.000Z'
    },
    { dataPath, now: new Date('2026-12-29T01:00:00.000Z') }
  );

  const now = new Date('2026-12-29T08:00:00.000Z');
  const cancelled = cancelBooking(created.id, { dataPath, now });

  assert.equal(cancelled.status, 'cancelled');
  assert.equal(cancelled.cancelledAt, now.toISOString());

  const all = listBookings(dataPath);
  assert.equal(all.length, 1);
  assert.equal(all[0].status, 'cancelled');
});

test('cancelBooking rejects when booking does not exist', () => {
  const dataPath = createTempDataPath();
  assert.throws(
    () => cancelBooking('bk-999', { dataPath, now: new Date('2026-12-29T08:00:00.000Z') }),
    (err) => err.statusCode === 404 && /Không tìm thấy lịch đặt phòng/.test(err.message)
  );
});

test('cancelBooking rejects when booking is already cancelled', () => {
  const dataPath = createTempDataPath();
  const created = createBooking(
    {
      roomName: 'Phòng A',
      bookedBy: 'Nguyễn An',
      startTime: '2026-12-30T10:00:00.000Z',
      endTime: '2026-12-30T11:00:00.000Z'
    },
    { dataPath, now: new Date('2026-12-29T01:00:00.000Z') }
  );

  const firstTime = new Date('2026-12-29T08:00:00.000Z');
  cancelBooking(created.id, { dataPath, now: firstTime });

  assert.throws(
    () => cancelBooking(created.id, { dataPath, now: new Date('2026-12-29T09:00:00.000Z') }),
    (err) => err.statusCode === 409 && /đã được huỷ trước đó/.test(err.message)
  );

  const all = listBookings(dataPath);
  assert.equal(all[0].cancelledAt, firstTime.toISOString());
});

test('cancelBooking rejects when booking has already started', () => {
  const dataPath = createTempDataPath();
  const created = createBooking(
    {
      roomName: 'Phòng B',
      bookedBy: 'Trần Bình',
      startTime: '2026-12-28T08:00:00.000Z',
      endTime: '2026-12-28T09:30:00.000Z'
    },
    { dataPath, now: new Date('2026-12-27T08:00:00.000Z') }
  );

  assert.throws(
    () => cancelBooking(created.id, { dataPath, now: new Date('2026-12-28T08:00:00.000Z') }),
    (err) => err.statusCode === 409 && /Không thể huỷ lịch đã bắt đầu/.test(err.message)
  );

  const all = listBookings(dataPath);
  assert.equal(all[0].status, 'booked');
});
