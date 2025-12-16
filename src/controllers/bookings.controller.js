"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBooking = void 0;
const db_ts_1 = require("/db.ts");
const booking_schema_1 = require("../schemas/booking.schema");
const createBooking = async (req, res) => {
    const data = booking_schema_1.bookingSchema.parse(req.body);
    if (data.startTime >= data.endTime)
        return res.status(400).json({ message: 'Invalid time range' });
    const today = new Date().toISOString().split('T')[0];
    if (data.date < today)
        return res.status(400).json({ message: 'Past dates not allowed' });
    const [user] = await db_ts_1.pool.query('SELECT id FROM users WHERE id=?', [data.userId]);
    const [room] = await db_ts_1.pool.query('SELECT id FROM rooms WHERE id=?', [data.roomId]);
    if (!user.length || !room.length)
        return res.status(400).json({ message: 'User or Room not found' });
    const [count] = await db_ts_1.pool.query('SELECT COUNT(*) total FROM bookings WHERE user_id=? AND date=?', [data.userId, data.date]);
    if (count[0].total >= 2)
        return res.status(400).json({ message: 'Max 2 bookings per day' });
    const [overlap] = await db_ts_1.pool.query(`SELECT id FROM bookings 
    WHERE room_id=? AND date=? 
    AND NOT (end_time <= ? OR start_time >= ?)`, [data.roomId, data.date, data.startTime, data.endTime]);
    if (overlap.length)
        return res.status(400).json({ message: 'Time overlap' });
    await db_ts_1.pool.query(`INSERT INTO bookings (user_id, room_id, date, start_time, end_time)
    VALUES (?, ?, ?, ?, ?)`, [data.userId, data.roomId, data.date, data.startTime, data.endTime]);
    res.status(201).json({ message: 'Booking created' });
};
exports.createBooking = createBooking;
//# sourceMappingURL=bookings.controller.js.map