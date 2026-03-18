import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Supplier } from '../../models/supplier.interface';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-supplier-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supplier-details.html',
  styleUrl: './supplier-details.css'
})
export class SupplierDetailsComponent implements OnInit {
  supplier: Supplier | undefined;
  supplierId = 0;
  productsText = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supplierService: SupplierService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.supplierId = Number(params['id']);
      const foundSupplier = this.supplierService.getSupplierById(this.supplierId);

      if (foundSupplier) {
        this.supplier = {
          ...foundSupplier,
          productsSupplied: [...foundSupplier.productsSupplied]
        };
        this.productsText = this.supplier.productsSupplied.join(', ');
      }
    });
  }

  saveChanges(): void {
    if (!this.supplier) {
      return;
    }

    this.supplier.productsSupplied = this.productsText
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    this.supplierService.updateSupplier(this.supplier);
    alert('Supplier updated successfully.');
  }

  goBack(): void {
    this.router.navigate(['/suppliers']);
  }
}
