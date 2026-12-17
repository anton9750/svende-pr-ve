
import styled from "styled-components";

// #hook - Fetch My Schedule data
import { useMySchedule } from "../../hooks/useMySchedule";

// #components - My Schedule page components
import TopBar from "../../components/mySchedule/TopBar";
import ScheduleRow from "../../components/mySchedule/ScheduleRow";


// #styled - Main page container
const PageContainer = styled.main`
    width: 100%;
    min-height: 100vh;

    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
`;


// #styled - List of booked classes
const ScheduleList = styled.section`
    display: flex;
    flex-direction: column;

    padding: 0 ${({ theme }) => theme.spacing.lg};
`;


// #component - My Schedule page
const MySchedule = () => {

    // #hook - Get My Schedule entries, loading and error
    const { entries, loading, error } = useMySchedule();


    // #loading - Show loading message
    if (loading) {
        return <p>Loading My Schedule...</p>;
    }


    // #error - Show error message
    if (error) {
        return <p>Could not load My Schedule: {error}</p>;
    }


    return (

        <PageContainer>

            <TopBar />

            <ScheduleList>

                {/* #empty - No booked classes yet */}
                {entries.length === 0 && (
                    <p>You have no booked classes yet.</p>
                )}


                {/* #map - Render every booked class */}
                {entries.map((entry, index) => (
                    <ScheduleRow key={index} entry={entry} />
                ))}

            </ScheduleList>

        </PageContainer>

    );

};

export default MySchedule;
