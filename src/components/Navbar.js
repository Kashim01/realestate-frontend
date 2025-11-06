import React, { useContext, useState } from 'react';
import { Navbar, Nav, Container, Form, FormControl, Button, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { CgProfile } from "react-icons/cg";
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const NavigationBar = () => {
  const { token, logout, role } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?title=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue('');
    }
  };

  const normalizedRole = role ? role.toLowerCase() : "";

  return (
    <Navbar expand="lg" className="custom-navbar" style={{ backgroundColor: "#17e6e6" }}>
      <Container>
        <Navbar.Brand as={Link} to="/">Real Estate</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">

          {/* Left navigation */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/properties">Properties</Nav.Link>
            <Nav.Link as={Link} to="/agents">Agents</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact Us</Nav.Link>

            {token && (
              <Nav.Link as={Link} to="/profile">
                <CgProfile style={{ marginRight: '5px' }} />
                Profile
              </Nav.Link>
            )}

            {(normalizedRole === 'agent' || normalizedRole === 'admin') && (
              <NavDropdown title="Agent Panel" id="agent-dropdown">
                <NavDropdown.Item as={Link} to="/add-property">➕ Add Property</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/my-properties">🏘️ My Properties</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/contact-requests">📬 Contact Requests</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/rent-applications">🏷️ Rent Applications</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/pending-rent-applications">⏳ Pending Rent Requests</NavDropdown.Item>
              </NavDropdown>
            )}

            {normalizedRole === 'admin' && (
              <NavDropdown title="Admin" id="admin-dropdown">
                <NavDropdown.Item as={Link} to="/admin/create-role">Create Role</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/create-agent">Create Agent</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/assign-role">Assign Role</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/pending-agents">Pending Agents</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/approved-agents">Approved Agents</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/get-agent">Find Agents</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/all-users">AllUsersWithRoles</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/update-roles">UpdateUserRoles</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/admin/AdminContactMessages">📩 Manage Messages</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/contact-requests">📬 All Contact Requests</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/rent-applications">🏷️ All Rent Applications</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/pending-rent-applications">⏳ Pending Rent Requests</NavDropdown.Item>
              </NavDropdown>
            )} 

            {normalizedRole === 'user' && (
              <NavDropdown title="User Panel" id="user-dropdown">
                <NavDropdown.Item as={Link} to="/my-rent-applications">🏠 My Rent Applications</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>

          {/* Search bar */}
          <Form className="d-flex me-3 search-form" onSubmit={handleSearch}>
            <FormControl
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
            />
            <Button variant="outline-light" type="submit">Search</Button>
          </Form>

          {/* Right side buttons */}
          <Nav className="align-items-center social-icons">
            {!token ? (
              <>
                <Button as={Link} to="/login" variant="outline-light" className="me-2">Login</Button>
                <Button as={Link} to="/register" variant="outline-light" className="me-2">Sign up</Button>
              </>
            ) : (
              <>
                {normalizedRole !== 'admin' && (
                  <Button as={Link} to="/request-agent" variant="warning" className="me-2">Request Agent</Button>
                )}
                <Button onClick={handleLogout} variant="outline-danger" className="me-3">Logout</Button>
              </>
            )}
            <Nav.Link href="https://www.facebook.com" target="_blank"><FaFacebookF /></Nav.Link>
            <Nav.Link href="https://www.twitter.com" target="_blank"><FaTwitter /></Nav.Link>
            <Nav.Link href="https://www.instagram.com" target="_blank"><FaInstagram /></Nav.Link>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
