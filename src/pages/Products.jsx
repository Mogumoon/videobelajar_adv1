import { useState } from "react";
import Sidebar from "../components/Sidebar";

const Products = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      title: "Global Paradigm Produce",
      description:
        "Defini crucis repellat tener creber variom censura impacit currus tarite supplex demargo. Urbanus quae oerno totus trucido campana balbus.",
      price: "Rp180.05",
      mentor: "Freca Stiedemann",
      role: "Legacy Configuration Manager",
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    price: "",
    mentorName: "",
    mentorRole: "",
    photoUrl: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      const newProduct = {
        id: products.length + 1,
        title: formData.title,
        description: formData.description,
        price: formData.price || "Rp0",
        mentor: formData.mentorName,
        role: formData.mentorRole,
      };
      setProducts([newProduct, ...products]);
      setFormData({
        title: "",
        subtitle: "",
        price: "",
        mentorName: "",
        mentorRole: "",
        photoUrl: "",
        description: "",
      });
    }
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="w-full md:ml-48 min-h-screen bg-[#FFF8EE] pt-16">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Manajemen Produk
          </h1>

          {/* Tambah Produk Baru */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Tambah Produk Baru
            </h2>

            <form onSubmit={handleAddProduct} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {/* Judul Produk */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Judul Produk <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Contoh: Belajar React JS"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  />
                </div>

                {/* Sub-Judul */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sub-Judul
                  </label>
                  <input
                    type="text"
                    name="subtitle"
                    value={formData.subtitle}
                    onChange={handleChange}
                    placeholder="Contoh: Pemula hingga Mahir"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Harga */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Harga (IDR) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Nama Mentor */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Mentor
                  </label>
                  <input
                    type="text"
                    name="mentorName"
                    value={formData.mentorName}
                    onChange={handleChange}
                    placeholder="Nama Mentor"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Role Mentor */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role Mentor
                  </label>
                  <input
                    type="text"
                    name="mentorRole"
                    value={formData.mentorRole}
                    onChange={handleChange}
                    placeholder="Contoh: Software Engineer"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* URL Foto */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL Foto
                  </label>
                  <input
                    type="url"
                    name="photoUrl"
                    value={formData.photoUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              {/* Deskripsi */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deskripsi
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Deskripsi lengkap produk..."
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  Tambah Produk
                </button>
              </div>
            </form>
          </div>

          {/* Daftar Produk */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-8 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">
                Daftar Produk ({products.length})
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      NO
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      PRODUK
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      HARGA
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      MENTOR
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      AKSI
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {products.map((product, index) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="font-semibold text-gray-800">
                          {product.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {product.description.substring(0, 50)}...
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-green-600 font-medium">
                        {product.price}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        <div className="font-medium">{product.mentor}</div>
                        <div className="text-xs text-gray-500">
                          {product.role}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 font-semibold">
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="text-red-600 hover:text-red-800 font-semibold"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
