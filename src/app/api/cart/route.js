import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(request) {
  const ownerId = request.nextUrl.searchParams.get("ownerId");
  if (!ownerId) return NextResponse.json({ error: "ownerId required" }, { status: 400 });

  const client = await clientPromise;
  const db = client.db();

  const cart = await db.collection("cart").find({ ownerId }).toArray();
  return NextResponse.json(cart);
}

export async function POST(request) {
  const client = await clientPromise;
  const db = client.db();
  const body = await request.json();
  const { productId, name, price, image, ownerId, ownerType } = body;

  if (!productId || !ownerId) return NextResponse.json({ error: "productId and ownerId required" }, { status: 400 });

  const existing = await db.collection("cart").findOne({ productId, ownerId });

  if (existing) {
    await db.collection("cart").updateOne(
      { productId, ownerId },
      { $inc: { qty: 1 } }
    );
  } else {
    await db.collection("cart").insertOne({ productId, name, price, image, qty: 1, ownerId, ownerType });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(request) {
  const client = await clientPromise;
  const db = client.db();
  const body = await request.json();
  const { productId, ownerId } = body;

  if (!productId || !ownerId) return NextResponse.json({ error: "productId and ownerId required" }, { status: 400 });

  await db.collection("cart").deleteOne({ productId, ownerId });
  return NextResponse.json({ success: true });
}

export async function PATCH(request) {
  const client = await clientPromise;
  const db = client.db();
  const body = await request.json();
  const { productId, ownerId } = body;

  if (!productId || !ownerId) return NextResponse.json({ error: "productId and ownerId required" }, { status: 400 });

  await db.collection("cart").updateOne(
    { productId, ownerId },
    { $inc: { qty: 1 } }
  );

  return NextResponse.json({ success: true });
}

export async function PUT(request) {
  const client = await clientPromise;
  const db = client.db();
  const body = await request.json();
  const { productId, ownerId } = body;

  if (!productId || !ownerId) return NextResponse.json({ error: "productId and ownerId required" }, { status: 400 });

  const item = await db.collection("cart").findOne({ productId, ownerId });
  if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });

  if (item.qty >= 1) {
    await db.collection("cart").updateOne({ productId, ownerId }, { $inc: { qty: -1 } });
  }

  return NextResponse.json({ success: true });
}
