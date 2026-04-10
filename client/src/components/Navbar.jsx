export default function Navbar() {
    return (
        <div className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow">
            <h1 className="text-xl font-bold">Personal Expense Tracker</h1>
            <button
                onClick={() => {
                    localStorage.removeItem("user");
                    window.location.href = "/";
                }}
                className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
            >
                Logout
            </button>
        </div>
    );
}