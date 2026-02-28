using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionInventarios.Models; 

namespace GestionInventarios.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProveedoresController : ControllerBase
    {
        private readonly SistemaComprasContext _context;

        public ProveedoresController()
        {
            _context = new SistemaComprasContext();
        }

        [HttpGet]
        public async Task<IActionResult> GetProveedores()
        {
            return Ok(await _context.Proveedores.ToListAsync());
        }

        [HttpPost]
        public async Task<IActionResult> CrearProveedor([FromBody] Proveedore proveedor)
        {
            _context.Proveedores.Add(proveedor);
            await _context.SaveChangesAsync();
            return Ok(proveedor);
        }
    }
}