using PosBackend.Models;

namespace PosBackend.Services
{
    public class OrderService
    {
        // We store orders here in memory
        private readonly List<Order> _orders = new();
        private readonly ProductService _productService;
        private int _nextId = 1;

        // We need ProductService to know how much things cost!
        public OrderService(ProductService productService)
        {
            _productService = productService;
        }

        public Order CreateOrder(List<OrderItemRequest> items)
        {
            decimal totalAmount = 0;

            // Calculate total price
            foreach (var item in items)
            {
                var product = _productService.GetById(item.ProductId);
                if (product != null)
                {
                    totalAmount += product.Price * item.Quantity;
                }
            }

            // Create the order
            var order = new Order
            {
                Id = _nextId++,
                TotalAmount = totalAmount,
                Timestamp = DateTime.Now
            };

            // Save it to our list
            _orders.Add(order);

            return order;
        }

        public List<Order> GetAll() => _orders;
    }
}
