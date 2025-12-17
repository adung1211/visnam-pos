import React, { useState, useEffect, useMemo } from 'react';
import { Container, Table, Badge, Card, Row, Col } from 'react-bootstrap';
import { Clock, Hash, DollarSign, TrendingUp, ShoppingBag, Calendar, CheckCircle } from 'lucide-react';
import { getOrders, createSignalRConnection } from '../services/api';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Derived statistics - no need for state!
    const stats = useMemo(() => {
        const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        const count = orders.length;
        return {
            totalRevenue: revenue,
            totalOrders: count,
            avgOrderValue: count > 0 ? revenue / count : 0
        };
    }, [orders]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await getOrders();
                const data = response.data;
                const sortedOrders = data.sort((a, b) => 
                    new Date(b.timestamp) - new Date(a.timestamp)
                );
                setOrders(sortedOrders);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();

        const connection = createSignalRConnection();

        connection.start()
            .then(() => {
                console.log('Connected to SignalR Hub');
                connection.on('ReceiveOrder', (newOrder) => {
                    setOrders(prevOrders => [newOrder, ...prevOrders]);
                });
            })
            .catch(err => console.error('SignalR Connection Error: ', err));

        return () => {
            if (connection) {
                connection.stop();
            }
        };
    }, []);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return {
            date: date.toLocaleDateString(),
            time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    return (
        <Container className="py-4 px-md-5">
            <h3 className="mb-4 fw-bold">Dashboard & Order History</h3>
            
            {/* Stats Cards */}
            <Row className="g-4 mb-5">
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100 bg-primary text-white">
                        <Card.Body className="d-flex align-items-center p-4">
                            <div className="bg-white bg-opacity-25 rounded-circle p-3 me-3">
                                <DollarSign size={24} className="text-white" />
                            </div>
                            <div>
                                <p className="mb-0 text-white-50 small text-uppercase fw-bold">Total Revenue</p>
                                <h3 className="mb-0 fw-bold">${stats.totalRevenue.toFixed(2)}</h3>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100 bg-white">
                        <Card.Body className="d-flex align-items-center p-4">
                            <div className="bg-success bg-opacity-10 rounded-circle p-3 me-3">
                                <ShoppingBag size={24} className="text-success" />
                            </div>
                            <div>
                                <p className="mb-0 text-muted small text-uppercase fw-bold">Total Orders</p>
                                <h3 className="mb-0 fw-bold text-dark">{stats.totalOrders}</h3>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100 bg-white">
                        <Card.Body className="d-flex align-items-center p-4">
                            <div className="bg-warning bg-opacity-10 rounded-circle p-3 me-3">
                                <TrendingUp size={24} className="text-warning" />
                            </div>
                            <div>
                                <p className="mb-0 text-muted small text-uppercase fw-bold">Avg. Order Value</p>
                                <h3 className="mb-0 fw-bold text-dark">${stats.avgOrderValue.toFixed(2)}</h3>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Orders Table */}
            <Card className="shadow-sm border-0 overflow-hidden">
                <Card.Header className="bg-white py-3 border-bottom border-light">
                    <h5 className="mb-0 fw-bold">Recent Orders</h5>
                </Card.Header>
                <Card.Body className="p-0">
                    <Table hover responsive className="mb-0 align-middle">
                        <thead className="bg-light">
                            <tr>
                                <th className="py-3 px-4 border-0 text-secondary small text-uppercase">Order ID</th>
                                <th className="py-3 px-4 border-0 text-secondary small text-uppercase">Amount</th>
                                <th className="py-3 px-4 border-0 text-secondary small text-uppercase">Date & Time</th>
                                <th className="py-3 px-4 border-0 text-secondary small text-uppercase">Status</th>
                                <th className="py-3 px-4 border-0 text-secondary small text-uppercase text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-5 text-muted">
                                        <div className="mb-2"><Calendar size={32} className="text-secondary opacity-50"/></div>
                                        No orders found yet
                                    </td>
                                </tr>
                            ) : (
                                orders.map(order => {
                                    const { date, time } = formatDate(order.timestamp);
                                    return (
                                        <tr key={order.id} className="animate-fade-in border-bottom border-light">
                                            <td className="py-3 px-4">
                                                <div className="d-flex align-items-center">
                                                    <div className="bg-light rounded p-2 me-3 text-secondary">
                                                        <Hash size={16} />
                                                    </div>
                                                    <span className="fw-medium">#{order.id}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4">
                                                <span className="fw-bold text-dark">${order.totalAmount.toFixed(2)}</span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <div className="d-flex flex-column">
                                                    <span className="fw-medium text-dark">{date}</span>
                                                    <span className="small text-muted">{time}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4">
                                                <Badge bg="success" className="px-3 py-2 rounded-pill fw-normal">
                                                    <CheckCircle size={12} className="me-1" /> Paid
                                                </Badge>
                                            </td>
                                            <td className="py-3 px-4 text-end">
                                                <Badge bg="light" text="dark" className="cursor-pointer border">View</Badge>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default OrderHistory;