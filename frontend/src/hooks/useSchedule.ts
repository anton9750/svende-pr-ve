
import { useEffect, useState } from "react";

// #type - Import Schedule data structure
import type { ScheduleData } from "../types/schedule.types";


// #hook - Fetch Schedule data from backend
export const useSchedule = () => {

    const [schedule, setSchedule] = useState<ScheduleData | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {

        // #fetch - Get Schedule data from API
        const fetchSchedule = async () => {

            try {

                const response = await fetch("http://localhost:3000/api/schedule");


                // #validation - Check response
                if (!response.ok) {

                    throw new Error("Failed to fetch Schedule");

                }


                // #data - Convert response into ScheduleData
                const data: ScheduleData = await response.json();


                setSchedule(data);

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


        fetchSchedule();

    }, []);


    // #return - Expose data to Schedule page
    return {
        schedule,
        loading,
        error,
    };

};
