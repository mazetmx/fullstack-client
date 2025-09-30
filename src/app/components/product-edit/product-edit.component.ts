import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductFormComponent } from '../product-form/product-form.component';
import { ProductService } from '../../services/product.service';
import { Product, ProductCreate } from '../../models/product.model';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, ProductFormComponent],
  templateUrl: './product-edit.component.html'
})
export class ProductEditComponent implements OnInit {
  product: Product | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    const productId = this.route.snapshot.paramMap.get('id');

    if (!productId || isNaN(Number(productId))) {
      this.router.navigate(['/products']);
      return;
    }

    this.productService.getProduct(Number(productId)).subscribe({
      next: (product) => {
        this.product = product;
      },
      error: (error) => {
        console.error('Error loading product for edit:', error);
        this.router.navigate(['/products']);
      }
    });
  }

  onFormSubmit(productData: ProductCreate): void {
    if (!this.product) return;

    this.productService.updateProduct(this.product.id, productData).subscribe({
      next: () => {
        this.router.navigate(['/products']);
      },
      error: (error) => {
        console.error('Error updating product:', error);
       }
    });
  }
}