import { useState } from "react";
import API from "../api";

export default function TransactionForm({ fetchData }) {
    const [data, setData] = useState({ amount: "", type: "expense" });

    const handleSubmit = async () => {
        await API.post("/transactions", data);
        fetchData();
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow mb-4">
            <div className="flex gap-2">
                <input
                    className="flex-1 p-2 border rounded"
                    placeholder="Amount"
                    onChange={(e) => setData({ ...data, amount: e.target.value })}
                />

                <select
                    className="p-2 border rounded"
                    onChange={(e) => setData({ ...data, type: e.target.value })}
                >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>

                <button
                    onClick={handleSubmit}
                    className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
                >
                    Add
                </button>
            </div>
        </div>
    );
}