import { Link } from "react-router-dom";
import profile from "../assets/diniii.jpg";

export default function Home() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        {/* Foto */}
        <div className="flex justify-center mb-8">
          <img
            src={profile}
            alt="Dini Mutmainah Gafur"
            className="w-40 h-40 rounded-full object-cover shadow-lg ring-4 ring-blue-200"
          />
        </div>

        {/* Teks */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Hello 👋 <br />
          <span className="text-blue-600">
            Saya Dini Mutmainah Gafur
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Mahasiswa <span className="font-semibold text-gray-800">Sistem Informasi</span>  
          <br /> Angkatan 2024 <br />
          Universitas Ahmad Dahlan
        </p>

        {/* Button */}
        <Link
          to="/projects"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition"
        >
          Lihat Proyek
        </Link>
      </div>
    </section>
  );
}
