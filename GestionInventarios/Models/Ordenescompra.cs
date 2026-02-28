using System;
using System.Collections.Generic;

namespace GestionInventarios.Models;

public partial class Ordenescompra
{
    public int OrdenId { get; set; }

    public int ProveedorId { get; set; }

    public int ProductoId { get; set; }

    public int Cantidad { get; set; }

    public DateTime FechaOrden { get; set; }

    // El '?' es el salvavidas para que no sea obligatorio mandar todo el objeto desde Angular
    public virtual Producto? Producto { get; set; }

    public virtual Proveedore? Proveedor { get; set; }
}