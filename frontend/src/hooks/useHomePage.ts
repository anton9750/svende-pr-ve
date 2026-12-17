import { useEffect, useState } from "react";
import type { HomepageData } from "../types/homepage.types";

// #hook - Fetch homepage data from backend

export const useHomepage = () => {

    const [homepage, setHomepage] = useState<HomepageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        const fetchHomepage = async () => {

            try {

                const response = await fetch("http://localhost:3000/api/homepage");

                if (!response.ok) {
                    throw new Error("Failed to fetch homepage");
                }

                const data: HomepageData = await response.json();

                setHomepage(data);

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

        fetchHomepage();

    }, []);

    return {
        homepage,
        loading,
        error,
    };
};