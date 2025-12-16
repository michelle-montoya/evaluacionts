import { Request, Response } from 'express';
import { pool } from '../config/db';
import { userSchema } from '../schemas/user.schema';

export const getUsers = async (_: Request, res: Response) => {
  const [rows] = await pool.query('SELECT * FROM users');
res.json(rows);
};

export const getUserById = async (req: Request, res: Response) => {
const [rows]: any = await pool.query(
    'SELECT * FROM users WHERE id = ?',
    [req.params.id]
);
if (!rows.length) return res.status(404).json({ message: 'User not found' });
res.json(rows[0]);
};

export const createUser = async (req: Request, res: Response) => {
const data = userSchema.parse(req.body);
await pool.query(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [data.name, data.email]
);
res.status(201).json({ message: 'User created' });
};

export const updateUser = async (req: Request, res: Response) => {
const data = userSchema.parse(req.body);
await pool.query(
    'UPDATE users SET name=?, email=? WHERE id=?',
    [data.name, data.email, req.params.id]
);
    res.json({ message: 'User updated' });
};

export const deleteUser = async (req: Request, res: Response) => {
    await pool.query('DELETE FROM users WHERE id=?', [req.params.id]);
    res.json({ message: 'User deleted' });
};
