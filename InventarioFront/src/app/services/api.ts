import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://localhost:7015/api'; // Tu puerto del backend

  constructor(private http: HttpClient) {}

  // ---- PRODUCTOS ----
  getProductos() { return this.http.get(`${this.baseUrl}/Productos`); }
  crearProducto(prod: any) { return this.http.post(`${this.baseUrl}/Productos`, prod); }

  // ---- PROVEEDORES ----
  getProveedores() { return this.http.get(`${this.baseUrl}/Proveedores`); }
  crearProveedor(prov: any) { return this.http.post(`${this.baseUrl}/Proveedores`, prov); }

  // ---- ORDENES DE COMPRA ----
  getOrdenes() { return this.http.get(`${this.baseUrl}/OrdenesCompra`); }
  crearOrden(orden: any) { return this.http.post(`${this.baseUrl}/OrdenesCompra`, orden); }
}
