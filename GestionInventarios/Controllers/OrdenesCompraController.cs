using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionInventarios.Models;

namespace GestionInventarios.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdenesCompraController : ControllerBase
    {
        private readonly SistemaComprasContext _context;

        public OrdenesCompraController()
        {
            _context = new SistemaComprasContext();
        }

        [HttpGet]
        public async Task<IActionResult> GetOrdenes()
        {
            // OJO: Cambiado a Ordenescompras (con c minúscula)
            var ordenes = await _context.Ordenescompras
                .Include(o => o.Proveedor)
                .Include(o => o.Producto)
                .Select(o => new {
                    o.OrdenId,
                    Proveedor = o.Proveedor != null ? o.Proveedor.Nombre : "Sin Proveedor",
                    Producto = o.Producto != null ? o.Producto.Nombre : "Sin Producto",
                    o.Cantidad,
                    o.FechaOrden
                })
                .ToListAsync();

            return Ok(ordenes);
        }

        [HttpPost]
        // OJO: Cambiado a Ordenescompra (con c minúscula)
        public async Task<IActionResult> CrearOrden([FromBody] Ordenescompra orden)
        {
            try
            {
                // Limpiamos referencias virtuales para que Angular no nos tire error 500
                orden.Proveedor = null;
                orden.Producto = null;

                // OJO: Cambiado a Ordenescompras (con c minúscula)
                _context.Ordenescompras.Add(orden);
                await _context.SaveChangesAsync();

                return Ok(new { mensaje = "Orden de compra generada con éxito", orden });
            }
            catch (Exception ex)
            {
                var errorReal = ex.InnerException != null ? ex.InnerException.Message : ex.Message;
                return StatusCode(500, new { error = "Fallo en la BD: " + errorReal });
            }
        }
    }
}