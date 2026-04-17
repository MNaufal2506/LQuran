import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaBookBookmark } from "react-icons/fa6";

const Bookmark = () => {
  const { bookmarks } = useSelector((state) => state.quran);

  return (
    <div className="container mx-auto p-4 max-w-3xl">
      <Link
        to="/"
        className="inline-block mb-4 text-emerald-600 dark:text-emerald-400 font-semibold"
      >
        ← Kembali ke Home
      </Link>

      <h1 className="text-3xl font-bold mb-6 text-center flex items-center justify-center">
        <FaBookBookmark className="mr-1"/> Bookmark Ayat
      </h1>

      {bookmarks.length === 0 ? (
        <p className="text-center text-gray-500">Belum ada bookmark</p>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((b, index) => (
            <div
              key={index}
              className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow"
            >
              <p className="font-bold text-lg">
                {b.surah} - Ayat {b.nomorAyat}
              </p>

              <p className="text-sm text-gray-500">Surah ke-{b.nomorSurah}</p>

              <Link
                to={`/surat/${b.nomorSurah | 1}`}
                className="text-emerald-600 text-sm"
              >
                Buka Ayat →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmark;
