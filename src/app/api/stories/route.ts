import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function GET(request: NextRequest) {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query(
      'SELECT * FROM blowing_it_stories ORDER BY created_at DESC'
    );
    connection.release();
    return NextResponse.json({ stories: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to fetch stories' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, category, failure, lesson_learned, anonymous, username } = body;

    if (!title || !failure || !lesson_learned || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO blowing_it_stories (title, category, failure, lesson_learned, anonymous, username) VALUES (?, ?, ?, ?, ?, ?)',
      [title, category, failure, lesson_learned, anonymous, anonymous ? null : username]
    );
    connection.release();

    return NextResponse.json(
      { id: (result as any).insertId, message: 'Story created' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to create story' },
      { status: 500 }
    );
  }
}
