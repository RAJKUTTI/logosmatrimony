// pages/api/images/index.js
import dbConnect from "@/lib/dbConnect";
import Image from "@/models/image";

export default async function handler(req, res) {
  try {
    await dbConnect();  // Make sure the DB connection is successful
    
    if (req.method === "GET") {
      const images = await Image.find({});  // Fetch all images
      return res.status(200).json(images);
    }

    if (req.method === "POST") {
      const { src, title, size } = req.body;  // Create new image
      const newImage = await Image.create({ src, title, size });
      return res.status(201).json(newImage);
    }

    // Handle unsupported HTTP methods
    res.status(405).json({ message: "Method Not Allowed" });
  } catch (error) {
    console.error("Error in /api/images:", error);  // Log the error details
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
}
