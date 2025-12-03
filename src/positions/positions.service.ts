// src/positions/positions.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { OkPacket, RowDataPacket } from 'mysql2';
// DTOs must be imported from the external file
import { CreatePositionDto, UpdatePositionDto } from './dto/positions.dto'; 

// DTO interfaces removed from here as they are now imported

@Injectable()
export class PositionsService {
    constructor(private db: DatabaseService) {}

    private pool = () => this.db.getPool();

    // 1. Create a new position
    async createPosition(dto: CreatePositionDto) {
        // SQL uses database column name 'id' for the user foreign key
        const sql = `
            INSERT INTO positions (position_code, position_name, id)
            VALUES (?, ?, ?)
        `;

        const [result] = await this.pool().execute<OkPacket>(sql, [
            dto.position_code,
            dto.position_name,
            dto.userId, // Guaranteed to be defined by the controller
        ]);

        return {
            position_id: result.insertId,
            position_code: dto.position_code,
            position_name: dto.position_name,
            userId: dto.userId,
        };
    }

    // 2. Find a position by ID
    async findById(position_id: number) {
        const sql = `
            SELECT position_id, position_code, position_name, id, created_at
            FROM positions
            WHERE position_id = ?
        `;

        const [rows] = await this.pool().execute<RowDataPacket[]>(sql, [
            position_id,
        ]);

        if (!rows[0]) throw new NotFoundException('Position not found');

        return rows[0];
    }

    // 3. Get all positions
    async getAll() {
        const sql = `
            SELECT position_id, position_code, position_name, id, created_at
            FROM positions
            ORDER BY position_id DESC
        `;

        const [rows] = await this.pool().execute<RowDataPacket[]>(sql);
        return rows;
    }

    // 4. Update an existing position
    async updatePosition(position_id: number, partial: UpdatePositionDto) {
        const fields: string[] = [];
        const values: any[] = [];

        if (partial.position_code !== undefined) {
            fields.push('position_code = ?');
            values.push(partial.position_code);
        }

        if (partial.position_name !== undefined) {
            fields.push('position_name = ?');
            values.push(partial.position_name);
        }

        if (fields.length === 0) return this.findById(position_id);

        values.push(position_id);

        const sql = `
            UPDATE positions
            SET ${fields.join(', ')}
            WHERE position_id = ?
        `;

        await this.pool().execute(sql, values);

        return this.findById(position_id);
    }

    // 5. Delete a position
    async deletePosition(position_id: number) {
        const sql = `
            DELETE FROM positions
            WHERE position_id = ?
        `;

        const [res] = await this.pool().execute<OkPacket>(sql, [position_id]);

        return res.affectedRows === 1;
    }
}