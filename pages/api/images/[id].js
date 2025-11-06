import dbConnect from "@/lib/dbConnect";
import Image from "@/models/image";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;
  if (req.method === "PUT") {
    const updated = await Image.findByIdAndUpdate(id, req.body, { new: true });
    return res.status(200).json(updated);
  }
  if (req.method === "DELETE") {
    await Image.findByIdAndDelete(id);
    return res.status(204).end();
  }
  res.status(405).end();
}