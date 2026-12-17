
import { useEffect, useState } from "react";
import type { PopularClass } from "../types/popularClasses.types";

// #hook - Fetch popular classes from backend

export const usePopularClasses = () => {

    const [popularClasses, setPopularClasses] = useState<PopularClass[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        const fetchPopularClasses = async () => {

            try {

                const response = await fetch("http://localhost:3000/api/popular-classes");

                if (!response.ok) {
                    throw new Error("Failed to fetch popular classes");
                }

                const data: PopularClass[] = await response.json();

                setPopularClasses(data);

            } catch (error) {

                setError(
                    error instanceof Error
                        ? error.message
                        : "An unknown error occurred"
                );

            } finally {

                setLoading(false);

            }
        };

        fetchPopularClasses();

    }, []);

    return {
        popularClasses,
        loading,
        error,
    };
};
