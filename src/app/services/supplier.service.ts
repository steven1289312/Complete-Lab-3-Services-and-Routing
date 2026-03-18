import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier.interface';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {
  private suppliers: Supplier[] = [
    {
      id: 1,
      supplierName: 'TechSource Solutions',
      location: 'Quezon City',
      email: 'sales@techsource.com',
      contactPerson: 'Maria Santos',
      phone: '09171234567',
      productsSupplied: ['Laptops', 'Keyboards', 'Monitors'],
      status: 'Active',
      paymentTerms: 'Net 30'
    },
    {
      id: 2,
      supplierName: 'Metro Office Hub',
      location: 'Makati City',
      email: 'contact@metroofficehub.com',
      contactPerson: 'John Reyes',
      phone: '09182345678',
      productsSupplied: ['Office Chairs', 'Desks', 'Cabinets'],
      status: 'Active',
      paymentTerms: 'Net 15'
    },
    {
      id: 3,
      supplierName: 'Prime Gadgets Depot',
      location: 'Pasig City',
      email: 'info@primegadgets.com',
      contactPerson: 'Angela Cruz',
      phone: '09193456789',
      productsSupplied: ['Phones', 'Tablets', 'Accessories'],
      status: 'Active',
      paymentTerms: 'Net 30'
    },
    {
      id: 4,
      supplierName: 'Northwind Electronics',
      location: 'Caloocan City',
      email: 'support@northwind.com',
      contactPerson: 'Paolo Mendoza',
      phone: '09214567890',
      productsSupplied: ['CCTV', 'Routers', 'Switches'],
      status: 'Pending',
      paymentTerms: 'COD'
    },
    {
      id: 5,
      supplierName: 'Skyline Components',
      location: 'Taguig City',
      email: 'orders@skylinecomponents.com',
      contactPerson: 'Trisha Lim',
      phone: '09225678901',
      productsSupplied: ['RAM', 'SSD', 'Power Supply'],
      status: 'Active',
      paymentTerms: 'Net 45'
    },
    {
      id: 6,
      supplierName: 'BluePeak Industrial',
      location: 'Manila',
      email: 'sales@bluepeak.com',
      contactPerson: 'Carlos Dela Cruz',
      phone: '09236789012',
      productsSupplied: ['Tools', 'Safety Gear', 'Cables'],
      status: 'Active',
      paymentTerms: 'Net 30'
    },
    {
      id: 7,
      supplierName: 'Golden Link Trading',
      location: 'Cebu City',
      email: 'hello@goldenlink.com',
      contactPerson: 'Rhea Villanueva',
      phone: '09247890123',
      productsSupplied: ['Printers', 'Ink', 'Paper'],
      status: 'Inactive',
      paymentTerms: 'Net 60'
    },
    {
      id: 8,
      supplierName: 'Vertex Supply Co.',
      location: 'Davao City',
      email: 'admin@vertexsupply.com',
      contactPerson: 'Mark Gonzales',
      phone: '09258901234',
      productsSupplied: ['Servers', 'UPS', 'Network Racks'],
      status: 'Active',
      paymentTerms: 'Net 30'
    },
    {
      id: 9,
      supplierName: 'Harborline Distributors',
      location: 'Iloilo City',
      email: 'team@harborline.com',
      contactPerson: 'Nina Torres',
      phone: '09269012345',
      productsSupplied: ['Projectors', 'Screens', 'Speakers'],
      status: 'Pending',
      paymentTerms: 'Net 15'
    },
    {
      id: 10,
      supplierName: 'Summit Retail Partners',
      location: 'Baguio City',
      email: 'partners@summitretail.com',
      contactPerson: 'Kevin Flores',
      phone: '09270123456',
      productsSupplied: ['Wearables', 'Chargers', 'Power Banks'],
      status: 'Active',
      paymentTerms: 'Net 30'
    }
  ];

  getSuppliers(): Supplier[] {
    return this.suppliers;
  }

  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find((supplier) => supplier.id === id);
  }

  updateSupplier(updatedSupplier: Supplier): void {
    const index = this.suppliers.findIndex((supplier) => supplier.id === updatedSupplier.id);

    if (index !== -1) {
      this.suppliers[index] = {
        ...updatedSupplier,
        productsSupplied: [...updatedSupplier.productsSupplied]
      };
    }
  }
}
