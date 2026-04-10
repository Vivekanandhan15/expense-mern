export default function TransactionList({ transactions }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold mb-3">Transactions</h3>

            {transactions.map((t) => (
                <div
                    key={t._id}
                    className={`flex justify-between p-2 mb-2 rounded ${t.type === "income"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                >
                    <span>₹{t.amount}</span>
                    <span>{t.type}</span>
                </div>
            ))}
        </div>
    );
}