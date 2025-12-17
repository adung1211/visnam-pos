using PosBackend.Models;

namespace PosBackend.Services
{
    public class ProductService
    {
        private readonly List<Product> _products;

        public ProductService()
        {
            _products = new List<Product>
            {
                new Product { Id = 1, Name = "Espresso", Category = "Coffee", Price = 3.50m, ImageUrl = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 2, Name = "Cappuccino", Category = "Coffee", Price = 4.50m, ImageUrl = "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 3, Name = "Latte", Category = "Coffee", Price = 4.00m, ImageUrl = "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 4, Name = "Mocha", Category = "Coffee", Price = 5.00m, ImageUrl = "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 5, Name = "Iced Americano", Category = "Coffee", Price = 3.75m, ImageUrl = "https://images.ctfassets.net/v601h1fyjgba/1vlXSpBbgUo9yLzh71tnOT/a1afdbe54a383d064576b5e628035f04/Iced_Americano.jpg" },
                new Product { Id = 6, Name = "Caramel Macchiato", Category = "Coffee", Price = 4.75m, ImageUrl = "https://www.allrecipes.com/thmb/LgtetzzQWH3GMxFISSii84XEAB8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/258686-IcedCaramelMacchiato-ddmps-4x3-104704-2effb74f7d504b8aa5fbd52204d0e2e5.jpg" },
                new Product { Id = 7, Name = "Matcha Green Tea", Category = "Cold Drinks", Price = 4.25m, ImageUrl = "https://www.modernfarmhouseeats.com/wp-content/uploads/2022/02/starbucks-iced-matcha-latte-8.jpg" },
                new Product { Id = 8, Name = "Strawberry Smoothie", Category = "Cold Drinks", Price = 5.50m, ImageUrl = "https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 9, Name = "Croissant", Category = "Bakery", Price = 2.50m, ImageUrl = "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 10, Name = "Blueberry Muffin", Category = "Bakery", Price = 3.00m, ImageUrl = "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 11, Name = "Chocolate Cake", Category = "Bakery", Price = 4.50m, ImageUrl = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=300&auto=format&fit=crop" },
                new Product { Id = 12, Name = "Bagel Cream Cheese", Category = "Bakery", Price = 3.25m, ImageUrl = "https://images.arla.com/recordid/F412EBE9-850E-4704-A88277F66B5DD0FA/cream-cheese-bagel.jpg?width=1200&height=630&format=webp" }
            };
        }

        public List<Product> GetAll() => _products;

        public Product? GetById(int id) => _products.FirstOrDefault(p => p.Id == id);
    }
}
