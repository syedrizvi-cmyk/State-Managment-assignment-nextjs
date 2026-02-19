import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

interface QuotesState {
  quotes: Quote[];
  loading: boolean;
  error: string | null;
}

const initialState: QuotesState = {
  quotes: [],
  loading: false,
  error: null,
};

export const fetchQuotes = createAsyncThunk<
  Quote[],
  void,
  { rejectValue: string }
>(
  "quotes/fetchQuotes",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("https://dummyjson.com/quotes");

      if (!res.ok) {
        throw new Error("Failed to fetch");
      }

      const data = await res.json();
      return data.quotes;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Unknown error");
    }
  }
);

const quotesSlice = createSlice({
  name: "quotes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuotes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchQuotes.fulfilled, (state, action) => {
        state.loading = false;
        state.quotes = action.payload;
      })
      .addCase(fetchQuotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export default quotesSlice.reducer;
