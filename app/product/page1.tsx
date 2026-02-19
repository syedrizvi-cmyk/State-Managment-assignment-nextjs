"use client";

import { useEffect } from "react";
import { useLoader } from "../context/LoaderContext";

export default function ProductPage() {
  const { setLoading } = useLoader();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [setLoading]);

  return <h1>Products Page</h1>;
}
