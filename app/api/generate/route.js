import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    let client = await clientPromise;
    const body = await request.json();

    const db = client.db("URLSHORTENER");
    const collection = db.collection("url");

    const doc = await collection.findOne({
        shorturl: body.shorturl
    })
    if (doc) {
        return Response.json({ success: false, error: true, message: "Url already exists" });
    }
    const result = await collection.insertOne({
        url: body.url,
        shorturl: body.shorturl
    });

    return Response.json({ success: true, error: false, message: "url generated" });
}