"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./redux/store";
import { fetchQuotes } from "./redux/quotesSlice";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { quotes, loading, error } = useSelector(
    (state: RootState) => state.quotes
  );

  useEffect(() => {
    dispatch(fetchQuotes());
  }, [dispatch]);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Quotes (Redux + Next.js)</h1>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {quotes.map((q) => (
        <div key={q.id} style={{ marginBottom: "15px" }}>
          <p>{q.quote}</p>
          <strong>- {q.author}</strong>
        </div>
      ))}
    </div>
  );
}
