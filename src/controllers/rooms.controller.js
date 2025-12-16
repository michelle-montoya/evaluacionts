"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRoom = exports.getRooms = void 0;
const db_1 = require("../../db"); // Ajusta la ruta según tu estructura
const room_schema_1 = require("../../schemas/room.schema"); // Ajusta la ruta
const getRooms = async (_, res) => {
    const [rows] = await db_1.pool.query('SELECT * FROM rooms');
    res.json(rows);
};
exports.getRooms = getRooms;
const createRoom = async (req, res) => {
    const data = room_schema_1.roomSchema.parse(req.body);
    const [exists] = await db_1.pool.query('SELECT * FROM rooms WHERE room_number = ?', [data.room_number]);
    if (exists.length > 0) {
        return res.status(400).json({ message: 'Room already exists' });
    }
    const [result] = await db_1.pool.query('INSERT INTO rooms (room_number, type, price, status) VALUES (?, ?, ?, ?)', [data.room_number, data.type, data.price, data.status || 'available']);
    res.status(201).json({ message: 'Room created', data });
};
exports.createRoom = createRoom;
//# sourceMappingURL=rooms.controller.js.map