import { getDb } from "../config/db.js";

export const addIncome = async (req, res) => {
  const { amount, description, date } = req.body;
  await getDb().collection("transactions").insertOne({
    amount,
    description,
    type: "income",
    date,
    userId: req.user.id,
  });
  res.json({ Message: "Income Added!!" });
};

export const addExpense = async (req, res) => {
  const { amount, description, date } = req.body;
  await getDb().collection("transactions").insertOne({
    amount,
    description,
    type: "expense",
    date,
    userId: req.user.id,
  });
  res.json({ Message: "Expense Added!!" });
};

export const addTransaction = async (req, res) => {
  const { amount, description, date, type } = req.body;
  await getDb()
    .collection("transactions")
    .insertOne({
      amount,
      description,
      type: type?.toLowerCase() === "income" ? "income" : "expense",
      date,
      userId: req.user.id,
    });
  res.json({ Message: "Transaction Added!!" });
};

export const showStatement = async (req, res) => {
  const data = await getDb()
    .collection("transactions")
    .find({ userId: req.user.id })
    .toArray();
  res.json(data);
};
