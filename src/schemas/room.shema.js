"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roomSchema = void 0;
const zod_1 = require("zod");
exports.roomSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    capacity: zod_1.z.number().positive()
});
//# sourceMappingURL=room.shema.js.map