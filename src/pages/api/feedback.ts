import type { NextApiRequest, NextApiResponse } from "next";
import { Feedback } from "../../types/feedback";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST method allowed" });
  }

  const body: Feedback = req.body;

  console.log("📩 New Feedback Received:", body);

  return res.status(200).json({
    message: "Feedback received successfully!",
    data: body,
  });
}
