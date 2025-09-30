import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;
  isLoading = false;
  errorMessage = '';
  username: string | null = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    this.loadProduct();
  }

  loadProduct(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const productId = this.route.snapshot.paramMap.get('id');

    if (!productId || isNaN(Number(productId))) {
      this.errorMessage = 'Invalid product ID';
      this.isLoading = false;
      return;
    }

    this.productService.getProduct(Number(productId)).subscribe({
      next: (product) => {
        this.product = product;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load product details. Please try again.';
        this.isLoading = false;
        console.error('Error loading product:', error);
      }
    });
  }

  calculateDiscountedPrice(): string {
    if (!this.product) return '0.00';

    const price = Number(this.product.price) || 0;
    const discountRange = Number(this.product.discountRange) || 0;

    if (price <= 0) return '0.00';

    const discountAmount = (price * discountRange) / 100;
    const finalPrice = price - discountAmount;

    return finalPrice.toFixed(2);
  }

  calculateSavings(): string {
    if (!this.product || this.product.discountRange <= 0) return '0.00';

    const price = Number(this.product.price) || 0;
    const discountRange = Number(this.product.discountRange) || 0;
    const savings = (price * discountRange) / 100;

    return savings.toFixed(2);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}