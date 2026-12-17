import styled from "styled-components";

import type { MyScheduleEntry } from "../../types/mySchedule.types";

interface ScheduleRowProps {
    entry: MyScheduleEntry;
}

// #styled - One booked class row
const Row = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.xs};

    padding: ${({ theme }) => theme.spacing.md} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

// #styled - Day and time, above the class name
const Meta = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;

    font-size: 0.8125rem;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

// #styled - Class name
const ClassName = styled.h2`
    margin: 0;

    font-size: 1rem;
    font-weight: 600;

    color: ${({ theme }) => theme.colors.text};
`;

// #component - Single booked class: day, time and class name
const ScheduleRow = ({ entry }: ScheduleRowProps) => {

    return (
        <Row>

            <Meta>
                <span>{entry.day}</span>
                <span>{entry.time}</span>
            </Meta>

            <ClassName>
                {entry.className}
            </ClassName>

        </Row>
    );
};

export default ScheduleRow;
