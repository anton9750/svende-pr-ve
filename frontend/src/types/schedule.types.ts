
 // #type - Schedule data received from backend
export interface ScheduleData {

    title: string;

    heroImage: string | null;

    trainer: {

        name: string;

        bio: string;

        profileImage: string | null;

        specialties: string[] | null;

        experienceYears: number;

    } | null;

}
