import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET(request, {params}) {
    const {id} = await params;
    const PromisePool = mysqlPool.promise();
    const [rows, fields] = await PromisePool.query(
        `SELECT * FROM attractions WHERE id = ?;`,
        [id]
    );
    if (rows.length == 0) {
        return NextResponse.json(
            { message: `Attraction with id ${id} not found.` },
            { status: 404 }
        );
    }
    return NextResponse.json(rows[0]);
}