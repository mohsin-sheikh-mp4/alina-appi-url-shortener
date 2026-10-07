import { redirect } from "next/navigation"
import clientPromise from "@/lib/mongodb"

export default async function Page({ params }) {
    const shorturl = (await params).shorturl

    const client = await clientPromise
    const db = client.db("URLSHORTENER")
    const collection = db.collection("url")

    const doc = await collection.findOne({ shorturl: shorturl })
    console.log("looking for:", shorturl, "found:", doc)

    if (doc) {
        const target = doc.url.startsWith("http") ? doc.url : "https://" + doc.url
        redirect(target)
    } else {
        redirect(process.env.NEXT_PUBLIC_HOST)
    }
}