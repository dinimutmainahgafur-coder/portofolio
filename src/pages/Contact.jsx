export default function Contact() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-50 flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Hubungi Saya
        </h2>

        <form className="space-y-5">
          {/* Nama */}
          <div>
            <input
              type="text"
              placeholder="Nama"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Pesan */}
          <div>
            <textarea
              placeholder="Pesan"
              rows="4"
              className="w-full px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition shadow-md"
          >
            Kirim
          </button>
        </form>
      </div>
    </section>
  );
}
