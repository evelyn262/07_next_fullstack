import { mysqlPool } from "@/utils/db";
import { NextResponse } from "next/server";

export async function GET(request) {
    const PromisePool = mysqlPool.promise();
    const [rows, fields] = await PromisePool.query(
        `SELECT * FROM attractions;`
    )
    return NextResponse.json(rows);
}