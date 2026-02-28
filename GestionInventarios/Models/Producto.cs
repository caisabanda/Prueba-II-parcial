using System;
using System.Collections.Generic;

namespace GestionInventarios.Models;

public partial class Producto
{
    public int ProductoId { get; set; }

    public string Nombre { get; set; } = null!;

    public string? Descripcion { get; set; }

    public decimal Precio { get; set; }

    public int Stock { get; set; }

    public virtual ICollection<Ordenescompra> Ordenescompras { get; set; } = new List<Ordenescompra>();
}