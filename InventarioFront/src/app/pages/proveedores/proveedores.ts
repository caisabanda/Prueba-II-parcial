import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores.html'
})
export class Proveedores implements OnInit {
  lista: any[] = [];
  nuevo: any = { nombre: '', direccion: '', telefono: '', email: '' };

  constructor(private api: ApiService) {}

  ngOnInit() { this.cargar(); }

  cargar() {
    this.api.getProveedores().subscribe((res: any) => this.lista = res);
  }

  guardar() {
    this.api.crearProveedor(this.nuevo).subscribe(() => {
      alert('✅ Proveedor guardado');
      this.cargar();
      this.nuevo = { nombre: '', direccion: '', telefono: '', email: '' };
    });
  }
}
