
import { useEffect, useState } from "react";
import type { SearchResults } from "../types/search.types";

// #hook - Fetch search results (classes + trainers) from backend for a keyword
export const useSearch = (query: string) => {

    const [results, setResults] = useState<SearchResults | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        // #cleanup - Ignore the response if a newer search started first
        let ignore = false;

        const fetchResults = async () => {

            try {

                setLoading(true);
                setError(null);

                const response = await fetch(
                    `http://localhost:3000/api/search?q=${encodeURIComponent(query)}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch search results");
                }

                const data: SearchResults = await response.json();

                if (!ignore) {
                    setResults(data);
                }

            } catch (error) {

                if (!ignore) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "An unknown error occurred"
                    );
                }

            } finally {

                if (!ignore) {
                    setLoading(false);
                }

            }
        };

        fetchResults();

        return () => {
            ignore = true;
        };

    }, [query]);

    return {
        results,
        loading,
        error,
    };
};
