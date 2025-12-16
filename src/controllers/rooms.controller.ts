
import { Request, Response } from 'express';
import { pool } from '../config/db';
import { roomSchema, updateRoomSchema } from '../schemas/room.schema';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const getRooms = async (_: Request, res: Response) => {
  const [rows] = await pool.query('SELECT * FROM rooms');
    res.json(rows);
};

export const createRoom = async (req: Request, res: Response) => {
    const data = roomSchema.parse(req.body);

    const [exists]: any = await pool.query(
    'SELECT * FROM rooms WHERE room_number = ?',
    [data.room_number]
    );

    if (exists.length > 0) {
    return res.status(400).json({ message: 'Room already exists' });
    }

  const [result] = await pool.query(
    'INSERT INTO rooms (room_number, type, price, status) VALUES (?, ?, ?, ?)',
    [data.room_number, data.type, data.price, data.status || 'available']
  );
  
  res.status(201).json({ message: 'Room created', data });
};
