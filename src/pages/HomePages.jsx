import StudentCard from "../components/StudentCard";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-blue-100 p-10">
      <h1 className="text-3xl font-bold mb-6">Daftar Mahasiswa</h1>

      <div className="flex gap-4 flex-wrap">
        <StudentCard
         name="DYZA AZALIA"
          nim="101012400041"
          dob="02 Desember 2005"
          hobby="Menggambar"
        />

        <StudentCard
          name="ZALFA KHAIRUNISA"
          nim="101012400170"
          dob="23 November 2005"
          hobby="Olahraga"
        />
      </div>

      <button
        className="mt-8 px-5 py-2 bg-blue-600 text-blue rounded"
        onClick={() => navigate("/Kalkulator")}
      >
        BukaKalkulator
      </button>
    </div>
  );
}