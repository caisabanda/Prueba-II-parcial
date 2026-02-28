import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html'
})
export class Productos implements OnInit {
  lista: any[] = [];
  nuevo: any = { nombre: '', descripcion: '', precio: 0, stock: 0 };

  constructor(private api: ApiService) {}

  ngOnInit() { this.cargar(); }

  cargar() {
    this.api.getProductos().subscribe((res: any) => this.lista = res);
  }

  guardar() {
    this.api.crearProducto(this.nuevo).subscribe(() => {
      alert('✅ Producto guardado');
      this.cargar();
      this.nuevo = { nombre: '', descripcion: '', precio: 0, stock: 0 };
    });
  }
}
