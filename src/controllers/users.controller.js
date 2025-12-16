"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getUsers = void 0;
const db_1 = require("../config/db");
const user_schema_1 = require("../schemas/user.schema");
const getUsers = async (_, res) => {
    const [rows] = await db_1.pool.query('SELECT * FROM users');
    res.json(rows);
};
exports.getUsers = getUsers;
const getUserById = async (req, res) => {
    const [rows] = await db_1.pool.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (!rows.length)
        return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
};
exports.getUserById = getUserById;
const createUser = async (req, res) => {
    const data = user_schema_1.userSchema.parse(req.body);
    await db_1.pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [data.name, data.email]);
    res.status(201).json({ message: 'User created' });
};
exports.createUser = createUser;
const updateUser = async (req, res) => {
    const data = user_schema_1.userSchema.parse(req.body);
    await db_1.pool.query('UPDATE users SET name=?, email=? WHERE id=?', [data.name, data.email, req.params.id]);
    res.json({ message: 'User updated' });
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    await db_1.pool.query('DELETE FROM users WHERE id=?', [req.params.id]);
    res.json({ message: 'User deleted' });
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=users.controller.js.map