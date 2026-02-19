"use client";

import { useReducer, useEffect, useState } from "react";
type Product = {
  id: number;
  title: string;
  body?: string;
  userId?: number;
};
type State = {
  products: Product[];
  loading: boolean;
  error: string | null;
};


type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Product[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };


const initialState: State = {
  products: [],
  loading: false,
  error: null,
};


function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        products: action.payload,
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case "ADD_PRODUCT":
      return {
        ...state,
        products: [...state.products, action.payload],
      };

    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter(
          (product) => product.id !== action.payload
        ),
      };

    default:
      return state;
  }
}


export default function ProductsPage() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [title, setTitle] = useState<string>("");

  
  useEffect(() => {
    const fetchProducts = async () => {
      dispatch({ type: "FETCH_START" });

      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch");
        }

        const data: Product[] = await res.json();

        dispatch({ type: "FETCH_SUCCESS", payload: data });
      } catch (err) {
        if (err instanceof Error) {
          dispatch({ type: "FETCH_ERROR", payload: err.message });
        } else {
          dispatch({ type: "FETCH_ERROR", payload: "Unknown error" });
        }
      }
    };

    fetchProducts();
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;

    const newProduct = {
      title,
      body: "Demo description",
      userId: 1,
    };

    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newProduct),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to add");
      }

      const data: Product = await res.json();

      dispatch({ type: "ADD_PRODUCT", payload: data });
      setTitle("");
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      dispatch({ type: "DELETE_PRODUCT", payload: id });
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Next.js Products (useReducer + TypeScript)</h1>

      {state.loading && <p>Loading...</p>}
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter product"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {state.products.map((product) => (
          <li key={product.id}>
            {product.title}
            <button onClick={() => handleDelete(product.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
