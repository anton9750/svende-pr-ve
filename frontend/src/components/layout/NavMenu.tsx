
import { useState } from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";

// #props - Optional styling hook for the wrapper
interface NavMenuProps {
    className?: string;
}


// #data - Pages reachable from the menu
const NAV_LINKS = [
    { to: "/", label: "Home" },
    { to: "/popular-classes", label: "Popular Classes" },
    { to: "/schedule", label: "Schedule" },
    { to: "/search", label: "Search" },
    { to: "/my-schedule", label: "My Schedule" },
];


// #styled - Wrapper
const MenuWrapper = styled.div`
    position: relative;
`;


// #styled - Hamburger button
const IconButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 36px;
    height: 36px;

    background: rgba(0, 0, 0, 0.45);
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.full};
    padding: 0;

    color: #ffffff;
    cursor: pointer;
`;


// #styled - Dropdown menu
const Dropdown = styled.nav`
    position: absolute;
    z-index: 10;

    top: calc(100% + ${({ theme }) => theme.spacing.sm});
    right: 0;

    display: flex;
    flex-direction: column;

    min-width: 180px;

    background: #ffffff;
    border-radius: ${({ theme }) => theme.borderRadius.md};

    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
    overflow: hidden;
`;


// #styled - Navigation links
const DropdownLink = styled(NavLink)`
    padding: ${({ theme }) => theme.spacing.md};

    font-size: 0.9375rem;
    font-weight: 600;

    color: #000000;
    text-decoration: none;

    &.active {
        color: ${({ theme }) => theme.colors.primary};
    }

    &:hover {
        background: #f2f2f2;
    }
`;


// #component - Navigation menu
const NavMenu = ({ className }: NavMenuProps) => {

    // #state - Controls whether the dropdown is visible
    const [isOpen, setIsOpen] = useState(false);


    // #function - Toggle menu visibility
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };


    // #function - Close menu
    const closeMenu = () => {
        setIsOpen(false);
    };


    return (

        <MenuWrapper className={className}>

            {/* #button - Toggle dropdown */}
            <IconButton
                type="button"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                onClick={toggleMenu}
            >

                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                </svg>

            </IconButton>


            {/* #conditional - Only render dropdown when open */}
            {isOpen && (

                <Dropdown>

                    {/* #map - Render navigation links */}
                    {NAV_LINKS.map((link) => (

                        <DropdownLink
                            key={link.to}
                            to={link.to}
                            end={link.to === "/"}
                            onClick={closeMenu}
                        >
                            {link.label}
                        </DropdownLink>

                    ))}

                </Dropdown>

            )}

        </MenuWrapper>

    );

};

export default NavMenu;
