
import { useEffect, useState } from "react";

// #type - Import My Schedule entry structure
import type { MyScheduleEntry } from "../types/mySchedule.types";


// #hook - Fetch My Schedule entries from backend
export const useMySchedule = () => {

    const [entries, setEntries] = useState<MyScheduleEntry[]>([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {

        // #fetch - Get My Schedule entries from API
        const fetchMySchedule = async () => {

            try {

                const response = await fetch("http://localhost:3000/api/my-schedule");


                // #validation - Check response
                if (!response.ok) {

                    throw new Error("Failed to fetch My Schedule");

                }


                // #data - Convert response into MyScheduleEntry[]
                const data: MyScheduleEntry[] = await response.json();


                setEntries(data);

            } catch (error) {

                // #error - Handle possible errors
                setError(
                    error instanceof Error
                        ? error.message
                        : "An unknown error occurred"
                );

            } finally {

                // #loading - Stop loading
                setLoading(false);

            }

        };


        fetchMySchedule();

    }, []);


    // #return - Expose data to My Schedule page
    return {
        entries,
        loading,
        error,
    };

};
