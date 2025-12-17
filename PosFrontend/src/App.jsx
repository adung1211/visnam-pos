import React, { useState } from 'react';
import { Navbar, Nav, Container, Tab, Tabs } from 'react-bootstrap';
import { Store, History } from 'lucide-react';
import PosScreen from './components/PosScreen';
import OrderHistory from './components/OrderHistory';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('pos');

  return (
    <div className="min-vh-100">
      <Navbar bg="white" expand="lg" className="shadow-sm mb-4 sticky-top">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold text-primary d-flex align-items-center gap-2">
            <Store size={28} />
            <span>CoffeePOS</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
              <Nav.Link eventKey="pos" className="d-flex align-items-center gap-2 px-3">
                <Store size={18} /> POS Screen
              </Nav.Link>
              <Nav.Link eventKey="orders" className="d-flex align-items-center gap-2 px-3">
                <History size={18} /> Order History
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main>
        {activeTab === 'pos' ? <PosScreen /> : <OrderHistory />}
      </main>

      <footer className="py-4 text-center text-muted mt-auto">
        <Container>
          <small>&copy; 2025 CoffeePOS System. Built with React & ASP.NET Core.</small>
        </Container>
      </footer>
    </div>
  );
}

export default App;