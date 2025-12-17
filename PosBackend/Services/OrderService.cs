using PosBackend.Models;

namespace PosBackend.Services
{
    public class OrderService
    {
        private readonly List<Order> _orders = new();
        private readonly ProductService _productService;
        private int _nextId = 1;

        public OrderService(ProductService productService)
        {
            _productService = productService;
        }

        public Order CreateOrder(List<OrderItemRequest> items)
        {
            decimal totalAmount = 0;

            foreach (var item in items)
            {
                var product = _productService.GetById(item.ProductId);
                if (product != null)
                {
                    totalAmount += product.Price * item.Quantity;
                }
            }

            var order = new Order
            {
                Id = _nextId++,
                TotalAmount = totalAmount,
                Timestamp = DateTime.Now
            };

            _orders.Add(order);

            return order;
        }

        public List<Order> GetAll() => _orders;
    }
}