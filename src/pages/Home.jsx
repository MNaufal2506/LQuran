import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllSurah, setSearchTerm } from "../features/quranSlice";
import { Link } from "react-router-dom";
import { SkeletonCard } from "../components/Skeleton";
import { FaBookBookmark } from "react-icons/fa6";

const Home = () => {
  const dispatch = useDispatch();

  const { surahList, loading, searchTerm } = useSelector(
    (state) => state.quran,
  );

  useEffect(() => {
    dispatch(getAllSurah());
  }, [dispatch]);

  const filteredSurah = surahList.filter((s) =>
    s.namaLatin.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="container mx-auto p-4">
      {/* HEADER */}
      <header className="text-center my-8">
        <h1 className="text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
          LQur'an
        </h1>
      </header>

      <Link
        to="/bookmark"
        className="flex items-center justify-center text-center mb-4 text-emerald-600 font-semibold"
      >
        <FaBookBookmark className="mr-1"/> Lihat Bookmark
      </Link>

      {/* SEARCH */}
      <div className="mb-8 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Cari Surah..."
          className="w-full p-3 border-2 border-emerald-500 rounded-lg outline-none 
          focus:ring-2 focus:ring-emerald-300
          bg-white dark:bg-gray-800 
          text-black dark:text-white"
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading
          ? [...Array(9)].map((_, i) => <SkeletonCard key={i} />)
          : filteredSurah.map((surah) => (
              <Link to={`/surat/${surah.nomor}`} key={surah.nomor}>
                <div
                  className="p-5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 
                rounded-xl hover:shadow-lg transition-all hover:border-emerald-500 group"
                >
                  <div className="flex justify-between items-center">
                    {/* KIRI */}
                    <div className="flex items-center gap-4">
                      <span className="bg-emerald-100 text-emerald-700 w-10 h-10 flex items-center justify-center rounded-full font-bold">
                        {surah.nomor}
                      </span>

                      <div>
                        <h3 className="font-bold text-lg group-hover:text-emerald-600 dark:text-white">
                          {surah.namaLatin}
                        </h3>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {surah.arti}
                        </p>
                      </div>
                    </div>

                    {/* KANAN */}
                    <div className="text-right">
                      <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                        {surah.nama}
                      </h3>

                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        {surah.jumlahAyat} Ayat
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
      </div>
    </div>
  );
};

export default Home;
