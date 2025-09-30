import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductFormComponent } from '../product-form/product-form.component';
import { ProductService } from '../../services/product.service';
import { ProductCreate } from '../../models/product.model';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [CommonModule, ProductFormComponent],
  templateUrl: './product-create.component.html'
})
export class ProductCreateComponent {
  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  onFormSubmit(productData: ProductCreate): void {
    this.productService.createProduct(productData).subscribe({
      next: (createdProduct) => {
        this.router.navigate(['/products']);
      },
      error: (error) => {
        console.error('Error creating product:', error);
      }
    });
  }
}