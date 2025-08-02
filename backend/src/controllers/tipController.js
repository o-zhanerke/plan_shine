import { getAllTips } from "../models/tipModel.js";

export const listTips = async (req, res) => {
  const tips = await getAllTips();
  res.json(tips);
};
