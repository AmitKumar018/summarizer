import { Router } from "express";
import Joi from "joi";
import Summary from "../models/Summary.js";
import { auth } from "../middleware/auth.js";
import { summarizeWithGemini } from "../services/summarizer.js";

const router = Router();

// Joi validation
const summarySchema = Joi.object({
  sourceType: Joi.string().valid("url", "text").required(),
  source: Joi.string().min(10).max(5000).required(),
});

router.post("/", auth, async (req, res) => {
  const { error } = summarySchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const { sourceType, source } = req.body;
    const summaryText = await summarizeWithGemini({ sourceType, source });
    const doc = await Summary.create({
      userId: req.user.id,
      sourceType,
      source,
      summary: summaryText,
    });
    res.json(doc);
  } catch (e) {
    res.status(500).json({ error: e?.message || "Summarization failed" });
  }
});

router.get("/", auth, async (req, res) => {
  const items = await Summary.find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .limit(50);
  res.json(items);
});

router.delete("/:id", auth, async (req, res) => {
  await Summary.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.json({ ok: true });
});

export default router;
