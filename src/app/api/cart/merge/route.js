import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request) {
  const client = await clientPromise;
  const db = client.db();

  const { guestId, userId } = await request.json();

  if (!guestId || !userId) {
    return NextResponse.json(
      { error: "guestId and userId required" },
      { status: 400 }
    );
  }

  const guestItems = await db
    .collection("cart")
    .find({ ownerId: guestId })
    .toArray();

  for (const item of guestItems) {
    const existing = await db.collection("cart").findOne({
      productId: item.productId,
      ownerId: userId,
    });

    if (existing) {
      await db.collection("cart").updateOne(
        { productId: item.productId, ownerId: userId },
        { $inc: { qty: item.qty } }
      );
    } else {
      const { _id, ...cleanItem } = item;

      await db.collection("cart").insertOne({
        ...cleanItem,
        ownerId: userId,
        ownerType: "user",
      });
    }
  }

  await db.collection("cart").deleteMany({ ownerId: guestId });

  return NextResponse.json({ merged: true });
}
