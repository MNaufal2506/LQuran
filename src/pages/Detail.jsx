import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getSurahDetail,
  toggleBookmark,
  setLastRead,
} from "../features/quranSlice";
import { SkeletonAyat } from "../components/Skeleton";
import { FaShareSquare } from "react-icons/fa";
import { FaBookBookmark } from "react-icons/fa6";
import { IoPinSharp } from "react-icons/io5";

const Detail = () => {
  const { nomor } = useParams();
  const dispatch = useDispatch();
  const { detailSurah, loading, lastRead, bookmarks } = useSelector(
    (state) => state.quran,
  );

  useEffect(() => {
    dispatch(getSurahDetail(nomor));
  }, [dispatch, nomor]);

  if (loading) {
    return (
      <div className="container mx-auto p-10 space-y-8">
        <SkeletonAyat />
      </div>
    );
  }

  const isBookmarked = (ayat) => {
    return bookmarks.some(
      (b) =>
        b.nomorAyat === ayat.nomorAyat && b.surah === detailSurah.namaLatin,
    );
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <Link to="/" className="text-emerald-600 font-bold mb-4 inline-block">
        ← Kembali
      </Link>

      {detailSurah && (
        <>
          {/* HEADER */}
          <div className="bg-emerald-600 text-white p-6 rounded-2xl text-center mb-6 shadow">
            <h1 className="text-3xl font-bold mb-2">{detailSurah.namaLatin}</h1>
            <p className="italic opacity-90">
              {detailSurah.arti} • {detailSurah.jumlahAyat} Ayat
            </p>

            <audio controls className="mx-auto w-full max-w-md mt-4">
              <source src={detailSurah.audioFull["05"]} type="audio/mpeg" />
            </audio>
          </div>

          {/* AYAT */}
          <div className="space-y-6">
            {detailSurah.ayat.map((ayat) => (
              <div
                key={ayat.nomorAyat}
                className={`p-6 rounded-2xl border shadow-sm transition
                ${
                  lastRead?.nomorSurah === detailSurah.nomor &&
                  lastRead?.nomorAyat === ayat.nomorAyat
                    ? "bg-yellow-100 dark:bg-yellow-700 ring-2 ring-yellow-400"
                    : "bg-white dark:bg-gray-800"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-emerald-500 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">
                    {ayat.nomorAyat}
                  </span>

                  <h2
                    className="text-3xl font-bold text-right leading-loose dark:text-white"
                    dir="rtl"
                  >
                    {ayat.teksArab}
                  </h2>
                </div>

                <p className="text-emerald-700 dark:text-emerald-300 text-right italic mb-2">
                  {ayat.teksLatin}
                </p>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {ayat.teksIndonesia}
                </p>

                <div className="flex gap-3 mt-4 flex-wrap text-sm">
                  <button
                    onClick={() =>
                      dispatch(
                        toggleBookmark({
                          nomorAyat: ayat.nomorAyat,
                          nomorSurah: detailSurah.nomor,
                          surah: detailSurah.namaLatin,
                        }),
                      )
                    }
                    className={`px-3 py-1 flex items-center rounded transition
                       ${
                         isBookmarked(ayat)
                           ? "bg-yellow-400 text-black"
                           : "bg-gray-100 dark:bg-gray-700"
                       }
                     `}
                  >
                    <FaBookBookmark className="mr-1"/> Bookmark
                  </button>

                  <button
                    onClick={() =>
                      dispatch(
                        setLastRead({
                          surah: detailSurah.namaLatin,
                          nomorSurah: detailSurah.nomor,
                          nomorAyat: ayat.nomorAyat,
                        }),
                      )
                    }
                    className="px-3 py-1 flex items-center bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded"
                  >
                    <IoPinSharp /> Last Read
                  </button>

                  <button
                    onClick={() => {
                      const text = `${ayat.teksArab}\n\n${ayat.teksIndonesia}`;
                      navigator.share
                        ? navigator.share({ title: "Ayat", text })
                        : navigator.clipboard.writeText(text);
                    }}
                    className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 rounded"
                  >
                    <FaShareSquare />
                    Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Detail;
