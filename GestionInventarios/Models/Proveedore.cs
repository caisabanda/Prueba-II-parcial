using System;
using System.Collections.Generic;

namespace GestionInventarios.Models;

public partial class Proveedore
{
    public int ProveedorId { get; set; }

    public string Nombre { get; set; } = null!;

    public string? Direccion { get; set; }

    public string? Telefono { get; set; }

    public string? Email { get; set; }

    public virtual ICollection<Ordenescompra> Ordenescompras { get; set; } = new List<Ordenescompra>();
}