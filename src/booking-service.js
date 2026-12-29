import { readBookings, writeBookings, DEFAULT_DATA_PATH } from './store.js';

export class BookingError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = 'BookingError';
    this.statusCode = statusCode;
  }
}

export function listBookings(dataPath = DEFAULT_DATA_PATH) {
  return readBookings(dataPath);
}

export function createBooking(input, { dataPath = DEFAULT_DATA_PATH, now = new Date() } = {}) {
  const { roomName, bookedBy, startTime, endTime } = input ?? {};

  if (!roomName || !bookedBy || !startTime || !endTime) {
    throw new BookingError('Vui lòng nhập đầy đủ phòng, người đặt, giờ bắt đầu và giờ kết thúc.', 400);
  }

  const start = new Date(startTime);
  const end = new Date(endTime);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    throw new BookingError('Thời gian không hợp lệ.', 400);
  }

  if (end <= start) {
    throw new BookingError('Giờ kết thúc phải sau giờ bắt đầu.', 400);
  }

  const bookings = readBookings(dataPath);
  const id = `bk-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const booking = {
    id,
    roomName: String(roomName).trim(),
    bookedBy: String(bookedBy).trim(),
    startTime: start.toISOString(),
    endTime: end.toISOString(),
    status: 'booked',
    createdAt: now.toISOString()
  };

  bookings.push(booking);
  writeBookings(bookings, dataPath);
  return booking;
}

export function cancelBooking(id, { dataPath = DEFAULT_DATA_PATH, now = new Date() } = {}) {
  const bookings = readBookings(dataPath);
  const index = bookings.findIndex((b) => b.id === id);

  if (index === -1) {
    throw new BookingError('Không tìm thấy lịch đặt phòng.', 404);
  }

  const booking = bookings[index];

  if (booking.status === 'cancelled') {
    throw new BookingError('Lịch đặt phòng này đã được huỷ trước đó.', 409);
  }

  if (new Date(booking.startTime).getTime() <= now.getTime()) {
    throw new BookingError('Không thể huỷ lịch đã bắt đầu.', 409);
  }

  const updated = {
    ...booking,
    status: 'cancelled',
    cancelledAt: now.toISOString()
  };

  bookings[index] = updated;
  writeBookings(bookings, dataPath);
  return updated;
}
