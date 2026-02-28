import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-ordenes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ordenes.html'
})
export class Ordenes implements OnInit {
  listaOrdenes: any[] = [];
  listaProveedores: any[] = [];
  listaProductos: any[] = [];

  nueva: any = { proveedorId: '', productoId: '', cantidad: 0, fechaOrden: '' };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.cargarTodo();
  }

  cargarTodo() {
    this.api.getOrdenes().subscribe((res: any) => this.listaOrdenes = res);
    this.api.getProveedores().subscribe((res: any) => this.listaProveedores = res);
    this.api.getProductos().subscribe((res: any) => this.listaProductos = res);
  }

  guardar() {
    const datos = {
      proveedorId: parseInt(this.nueva.proveedorId),
      productoId: parseInt(this.nueva.productoId),
      cantidad: this.nueva.cantidad,
      fechaOrden: this.nueva.fechaOrden
    };

    this.api.crearOrden(datos).subscribe(() => {
      alert('✅ Orden de compra generada');
      this.cargarTodo();
      this.nueva = { proveedorId: '', productoId: '', cantidad: 0, fechaOrden: '' };
    });
  }
}
