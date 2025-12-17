import React, { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Badge, Alert, Form, InputGroup } from 'react-bootstrap';
import { ShoppingCart, Plus, Minus, Trash2, CheckCircle, Search, Coffee, Cake, CupSoda, Tag } from 'lucide-react';
import { getProducts, createOrder } from '../services/api';

// Dummy data fallback if API fails
const CATEGORIES = [
    { id: 'all', name: 'All Menu', icon: Tag },
    { id: 'Coffee', name: 'Coffee', icon: Coffee },
    { id: 'Bakery', name: 'Bakery', icon: Cake },
    { id: 'Cold Drinks', name: 'Cold Drinks', icon: CupSoda },
];

const PosScreen = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setError(null);
                const response = await getProducts();
                let data = response.data;
                
                if (data && data.length > 0) {
                    const inferCategory = (name) => {
                        const lower = name.toLowerCase();
                        if (lower.includes('coffee') || lower.includes('latte') || lower.includes('espresso')) return 'Coffee';
                        if (lower.includes('cake') || lower.includes('muffin') || lower.includes('croissant')) return 'Bakery';
                        if (lower.includes('juice') || lower.includes('smoothie') || lower.includes('water')) return 'Cold Drinks';
                        return 'Other';
                    };

                    data = data.map(p => ({
                        ...p,
                        category: p.category || inferCategory(p.name),
                        imageUrl: p.imageUrl || `https://placehold.co/400x300?text=${p.name}`
                    }));
                }
                setProducts(data || []);
            } catch (error) {
                console.error("Critical error in fetchProducts:", error);
                setError("Failed to load products. Please ensure the backend is running.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const filteredProducts = useMemo(() => {
        let result = products;

        if (selectedCategory !== 'all') {
            result = result.filter(p => p.category === selectedCategory || (selectedCategory === 'Other' && !['Coffee', 'Bakery', 'Cold Drinks'].includes(p.category)));
        }
        return result;
    }, [products, selectedCategory]);

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (productId, delta) => {
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === productId
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const handleCheckout = async () => {
        if (cart.length === 0) return;

        try {
            const orderData = {
                items: cart.map(item => ({
                    productId: item.id,
                    quantity: item.quantity
                }))
            };
            await createOrder(orderData);
            setCart([]);
            setSuccessMessage("Order placed successfully!");
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (error) {
            console.error("Checkout failed:", error);
            setError("Failed to place order. Please try again.");
            setTimeout(() => setError(null), 3000);
        }
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    return (
        <Container fluid className="py-4 px-md-5">
            <Row className="g-4">
                <Col lg={8} xl={9}>
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-3">
                        <div>
                            <h2 className="fw-bold mb-1">Choose Category</h2>
                            <p className="text-muted mb-0">Select items to add to the order</p>
                        </div>

                    </div>

                    <div className="d-flex gap-2 overflow-auto pb-2 mb-4 category-scroll">
                        {CATEGORIES.map(cat => (
                            <Button
                                key={cat.id}
                                variant={selectedCategory === cat.id ? 'primary' : 'white'}
                                className={`d-flex align-items-center gap-2 rounded-pill px-4 py-2 border ${selectedCategory === cat.id ? 'shadow-sm' : ''}`}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                <cat.icon size={18} />
                                {cat.name}
                            </Button>
                        ))}
                    </div>

                    {error && <Alert variant="warning" className="mb-4">{error}</Alert>}

                    <Row xs={1} sm={2} md={3} xl={4} className="g-4">
                        {filteredProducts.map(product => (
                            <Col key={product.id} className="animate-fade-in">
                                <Card className="h-100 product-card overflow-hidden cursor-pointer" onClick={() => addToCart(product)}>
                                    <div className="position-relative">
                                        <Card.Img
                                            variant="top"
                                            src={product.imageUrl}
                                            style={{ height: '180px', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <Card.Body className="d-flex flex-column">
                                        <Card.Title className="h6 fw-bold mb-1 text-truncate">{product.name}</Card.Title>
                                        <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
                                            <span className="h5 mb-0 text-primary fw-bold">${product.price.toFixed(2)}</span>
                                            <Button
                                                variant="light"
                                                size="sm"
                                                className="rounded-circle p-2 text-primary"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    addToCart(product);
                                                }}
                                            >
                                                <Plus size={20} />
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Col>

                <Col lg={4} xl={3}>
                    <Card className="shadow-lg border-0 h-100 sticky-top" style={{ top: '100px', maxHeight: 'calc(100vh - 120px)' }}>
                        <Card.Header className="bg-white py-3 border-bottom border-light">
                            <div className="d-flex justify-content-between align-items-center">
                                <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
                                    <ShoppingCart size={20} /> Current Order
                                </h5>
                                <Badge bg="primary" pill>{cart.length} items</Badge>
                            </div>
                        </Card.Header>
                        <Card.Body className="d-flex flex-column p-0 overflow-hidden">
                            {successMessage && (
                                <Alert variant="success" className="m-3 d-flex align-items-center gap-2">
                                    <CheckCircle size={18} /> {successMessage}
                                </Alert>
                            )}

                            {cart.length === 0 ? (
                                <div className="text-center text-muted my-auto py-5">
                                    <div className="bg-light rounded-circle d-inline-flex p-4 mb-3 text-secondary">
                                        <ShoppingCart size={40} />
                                    </div>
                                    <p className="mb-0">Cart is empty</p>
                                    <small>Select items to start an order</small>
                                </div>
                            ) : (
                                <>
                                    <ListGroup variant="flush" className="flex-grow-1 overflow-auto px-3">
                                        {cart.map(item => (
                                            <ListGroup.Item key={item.id} className="py-3 border-light">
                                                <div className="d-flex justify-content-between mb-2">
                                                    <span className="fw-medium text-truncate pe-2">{item.name}</span>
                                                    <span className="fw-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <small className="text-muted">${item.price.toFixed(2)}</small>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="d-flex align-items-center bg-light rounded-pill p-1">
                                                            <Button
                                                                size="sm"
                                                                variant="link"
                                                                className="text-dark p-0 px-2 text-decoration-none"
                                                                onClick={() => updateQuantity(item.id, -1)}
                                                            >
                                                                <Minus size={14} />
                                                            </Button>
                                                            <span className="fw-bold px-2" style={{ minWidth: '24px', textAlign: 'center', fontSize: '0.9rem' }}>
                                                                {item.quantity}
                                                            </span>
                                                            <Button
                                                                size="sm"
                                                                variant="link"
                                                                className="text-dark p-0 px-2 text-decoration-none"
                                                                onClick={() => updateQuantity(item.id, 1)}
                                                            >
                                                                <Plus size={14} />
                                                            </Button>
                                                        </div>
                                                        <Button
                                                            size="sm"
                                                            variant="link"
                                                            className="text-danger p-0 ms-1"
                                                            onClick={() => removeFromCart(item.id)}
                                                        >
                                                            <Trash2 size={16} />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </ListGroup.Item>
                                        ))}
                                    </ListGroup>

                                    <div className="p-3 bg-light mt-auto">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <span className="text-muted">Subtotal</span>
                                            <span className="fw-bold">${calculateTotal().toFixed(2)}</span>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="text-muted">Tax (10%)</span>
                                            <span className="fw-bold">${(calculateTotal() * 0.1).toFixed(2)}</span>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center mb-4 pt-2 border-top border-secondary-subtle">
                                            <span className="h5 mb-0 fw-bold">Total</span>
                                            <span className="h4 mb-0 text-primary fw-bold">${(calculateTotal() * 1.1).toFixed(2)}</span>
                                        </div>
                                        <Button
                                            variant="primary"
                                            size="lg"
                                            className="w-100 py-3 fw-bold shadow-sm"
                                            onClick={handleCheckout}
                                        >
                                            Charge ${(calculateTotal() * 1.1).toFixed(2)}
                                        </Button>
                                    </div>
                                </>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default PosScreen;