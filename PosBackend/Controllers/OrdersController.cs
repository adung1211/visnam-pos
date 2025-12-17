using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using PosBackend.Services;
using PosBackend.Models;
using PosBackend.Hubs;

namespace PosBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly OrderService _orderService;
        private readonly IHubContext<OrderHub> _hubContext;

        public OrdersController(OrderService orderService, IHubContext<OrderHub> hubContext)
        {
            _orderService = orderService;
            _hubContext = hubContext;
        }

        // POST: api/orders
        [HttpPost]
        public async Task<ActionResult<Order>> CreateOrder([FromBody] CreateOrderRequest request)
        {
            if (request == null || request.Items == null || request.Items.Count == 0)
            {
                return BadRequest("Order must contain at least one product.");
            }

            var order = _orderService.CreateOrder(request.Items);
            
            // Broadcast the new order to all connected clients
            await _hubContext.Clients.All.SendAsync("ReceiveOrder", order);

            return Ok(order);
        }
        
        // GET: api/orders
        [HttpGet]
        public ActionResult<List<Order>> GetAll()
        {
            return Ok(_orderService.GetAll());
        }
    }
}
