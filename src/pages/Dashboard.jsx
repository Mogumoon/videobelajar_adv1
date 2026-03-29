import { authService } from "../utils/auth";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  const user = authService.getCurrentUser();

  return (
    <div className="flex">
      <Sidebar />
      <div className="w-full md:ml-48 min-h-screen bg-[#FFF8EE] pt-16">
        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Dashboard</h1>
          <p className="text-gray-600 mb-8">
            Selamat datang kembali,
            <span className="font-semibold text-orange-500">
              {" "}
              {user?.name || "Admin"}
            </span>
            !
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="text-sm text-gray-500 mb-2">Total Users</h3>
              <p className="text-4xl font-bold text-blue-600">
                {Math.floor(Math.random() * 100 + 20)}
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="text-sm text-gray-500 mb-2">Total Orders</h3>
              <p className="text-4xl font-bold text-green-600">
                {Math.floor(Math.random() * 500 + 100)}
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="text-sm text-gray-500 mb-2">Total Products</h3>
              <p className="text-4xl font-bold text-purple-600">
                {Math.floor(Math.random() * 200 + 40)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
