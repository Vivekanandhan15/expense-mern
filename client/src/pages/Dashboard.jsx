import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

export default function Dashboard() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const res = await API.get("/transactions");
            setTransactions(res.data || []);
        } catch (err) {
            console.error("Error fetching transactions:", err);

            // 🔐 If token expired → logout
            if (err.response?.status === 401) {
                localStorage.removeItem("user");
                window.location.href = "/";
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const balance = Array.isArray(transactions)
        ? transactions.reduce(
            (acc, t) =>
                t.type === "income" ? acc + Number(t.amount) : acc - Number(t.amount),
            0,
        )
        : 0;

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />

            <div className="max-w-2xl mx-auto mt-6">
                {/* 💰 Balance Card */}
                <div className="bg-white p-4 rounded-xl shadow mb-4 text-center">
                    <h2 className="text-lg">Balance</h2>
                    <p className="text-2xl font-bold">₹{balance}</p>
                </div>

                {/* ➕ Add Transaction */}
                <TransactionForm fetchData={fetchData} />

                {/* 📋 Transactions */}
                {loading ? (
                    <p className="text-center mt-4">Loading...</p>
                ) : transactions.length === 0 ? (
                    <p className="text-center mt-4 text-gray-500">No transactions yet</p>
                ) : (
                    <TransactionList transactions={transactions} />
                )}
            </div>
        </div>
    );
}