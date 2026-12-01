
import React, { useEffect, useState } from "react";
import Productlist from "./Productlist";
import { getProductList } from "./api";
import { Link, useSearchParams } from "react-router-dom";

const Productlistpage = () => {
  const [productListData, setProductListData] = useState({
    data: [],
    meta: { last_page: 1 },
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("query") || "";
  const sort = searchParams.get("sort") || "default";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  // Keep search text separate from URL updates
  const [searchText, setSearchText] = useState(query);

  useEffect(() => {
    setSearchText(query);
  }, [query]);

  // Search after 2 characters, with a small delay
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmedSearch = searchText.trim();

      if (trimmedSearch.length >= 2 || trimmedSearch.length === 0) {
        if (trimmedSearch !== query || page !== 1) {
          const newParams = new URLSearchParams(searchParams);
          newParams.set("query", trimmedSearch);
          newParams.set("page", "1");
          setSearchParams(newParams);
        }
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText, query, page, searchParams, setSearchParams]);

  // Fetch products
  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        let sortBy;
        let sortType = "asc";

        if (sort === "name") {
          sortBy = "name";
        } else if (sort === "priceL2H") {
          sortBy = "priceCents";
        } else if (sort === "priceH2L") {
          sortBy = "priceCents";
          sortType = "desc";
        }

        const result = await getProductList(
          sortBy,
          query,
          page,
          sortType
        );

        if (isMounted) {
          setProductListData({
            data: Array.isArray(result?.data) ? result.data : [],
            meta: {
              last_page: result?.meta?.last_page || 1,
            },
          });
        }
      } catch (err) {
        console.error("Product loading error:", err);
        if (isMounted) {
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [sort, query, page]);

  function handleSortChange(event) {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("sort", event.target.value);
    newParams.set("page", "1");
    setSearchParams(newParams);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Search bar and sorting always stay mounted */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">

        <input
          type="search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search products..."
          className="border border-gray-400 rounded-md px-4 py-3 w-full md:w-1/2 outline-none focus:ring-2 focus:ring-orange-500"
        />

        <select
          value={sort}
          onChange={handleSortChange}
          className="border border-gray-400 rounded-md px-4 py-3"
        >
          <option value="default">Default sort</option>
          <option value="name">Sort by name</option>
          <option value="priceL2H">Price: Low to High</option>
          <option value="priceH2L">Price: High to Low</option>
        </select>
      </div>

      {/* Only this section changes while loading */}
      {loading ? (
        <p className="text-center text-xl py-10">
          Loading products...
        </p>
      ) : error ? (
        <p className="text-center text-red-600 py-10">
          {error}
        </p>
      ) : productListData.data.length > 0 ? (
        <Productlist data={productListData.data} />
      ) : (
        <h2 className="text-center text-xl py-10">
          No products found.
        </h2>
      )}

      {/* Pagination */}
      {!loading && !error && (
        <div className="flex justify-center gap-2 mt-8 flex-wrap">
          {Array.from(
            { length: productListData.meta.last_page },
            (_, index) => index + 1
          ).map((pageNumber) => (
            <Link
              key={pageNumber}
              to={`?${new URLSearchParams({
                query,
                sort,
                page: String(pageNumber),
              }).toString()}`}
              className={`px-4 py-2 border rounded ${
                page === pageNumber
                  ? "bg-orange-600 text-white"
                  : "bg-white"
              }`}
            >
              {pageNumber}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Productlistpage;
