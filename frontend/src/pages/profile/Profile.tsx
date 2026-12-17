
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";

// #context - Logged-in user and logout action
import { useAuth } from "../../context/AuthContext";

// #styled - Main page container
const PageContainer = styled.main`
    width: 100%;
    min-height: 100vh;

    padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.xl};

    background: #ffffff;
    color: #000000;
`;

// #styled - Stacked navigation list
const NavList = styled.nav`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.lg};
`;

// #styled - A page link, styled like the ones in the burger menu
const NavItem = styled(Link)`
    font-size: 1.5rem;
    color: #000000;
    text-decoration: none;
`;

// #styled - Log out, visually identical to the links above
const LogoutButton = styled.button`
    align-self: flex-start;

    padding: 0;

    background: none;
    border: none;

    font-size: 1.5rem;
    color: #000000;
    cursor: pointer;
`;

// #component - Static profile page: a short navigation list plus Log out
const Profile = () => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();


    // #guard - Send anyone who isn't logged in back to the login page
    useEffect(() => {

        if (!user) {
            navigate("/login");
        }

    }, [user, navigate]);


    // #handler - Clear the session and return to the homepage
    const handleLogout = () => {
        logout();
        navigate("/");
    };


    // #guard - Render nothing while redirecting (or before rehydration finishes)
    if (!user) {
        return null;
    }


    return (

        <PageContainer>

            <NavList>

                <NavItem to="/">Home</NavItem>

                <NavItem to="/search">Search</NavItem>

                <NavItem to="/my-schedule">My Schedule</NavItem>

                <LogoutButton type="button" onClick={handleLogout}>
                    Log out
                </LogoutButton>

            </NavList>

        </PageContainer>

    );

};

export default Profile;
