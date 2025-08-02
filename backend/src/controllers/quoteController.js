import { getAllQuotes, addQuote } from "../models/quoteModel.js";

export const listQuotes = async (req, res) => {
  const quotes = await getAllQuotes();
  res.json(quotes);
};

export const createQuote = async (req, res) => {
  const quote = await addQuote(req.user.id, req.body.text);
  res.status(201).json(quote);
};
