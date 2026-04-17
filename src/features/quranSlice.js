import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAllSurah, fetchDetailSurah } from "../services/quranApi";

// ✅ SAFE LOCAL STORAGE
const loadFromLocalStorage = (key, defaultValue) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch {
    return defaultValue;
  }
};



// ============ ASYNC THUNK ============
export const getAllSurah = createAsyncThunk("quran/getAllSurah", async () => {
  const response = await fetchAllSurah();
  return response.data.data;
});

export const getSurahDetail = createAsyncThunk(
  "quran/getDetail",
  async (nomor) => {
    const response = await fetchDetailSurah(nomor);
    return response.data.data;
  },
);

// ============ INITIAL STATE ============
const initialState = {
  surahList: [],
  detailSurah: null,
  loading: false,
  error: null,
  searchTerm: "",
  bookmarks: loadFromLocalStorage("bookmarks", []),
  lastRead: loadFromLocalStorage("lastRead", null),
};

// ============ SLICE ============
const quranSlice = createSlice({
  name: "quran",
  initialState,

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    toggleBookmark: (state, action) => {
      const { nomorAyat, nomorSurah, surah } = action.payload;

      const exist = state.bookmarks.find(
        (item) =>
          item.nomorAyat === nomorAyat && item.nomorSurah === nomorSurah,
      );

      if (exist) {
        state.bookmarks = state.bookmarks.filter(
          (item) =>
            item.nomorAyat !== nomorAyat || item.nomorSurah !== nomorSurah,
        );
      } else {
        state.bookmarks.push({
          nomorAyat,
          nomorSurah, // ✅ WAJIB ADA
          surah,
        });
      }

      localStorage.setItem("bookmarks", JSON.stringify(state.bookmarks));
    },

    setLastRead: (state, action) => {
      state.lastRead = {
        ...action.payload,
        time: Date.now(),
      };
      localStorage.setItem("lastRead", JSON.stringify(state.lastRead));
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getAllSurah.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllSurah.fulfilled, (state, action) => {
        state.loading = false;
        state.surahList = action.payload;
      })
      .addCase(getAllSurah.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(getSurahDetail.pending, (state) => {
        state.loading = true;
        state.detailSurah = null;
      })
      .addCase(getSurahDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.detailSurah = action.payload;
      })
      .addCase(getSurahDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSearchTerm, toggleBookmark, setLastRead } =
  quranSlice.actions;

export default quranSlice.reducer;
