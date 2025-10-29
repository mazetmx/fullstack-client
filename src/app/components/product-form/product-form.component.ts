import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Product, ProductCreate } from '../../models/product.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  private _product: Product | null = null;


  @Input() set product(value: Product | null) {
    this._product = value;
    console.log('Product input changed:', value);

    // If we're in edit mode and get product data, populate the form
    if (this.isEditMode && value) {
      this.populateForm();
    }
  }
  get product(): Product | null {
    return this._product;
  }
  @Input() isEditMode = false;
  @Output() formSubmit = new EventEmitter<ProductCreate>();

  productForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  username: string | null = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.productForm = this.fb.group({
      category: ['', [Validators.required]],
      name: ['', [Validators.required]],
      price: ['', [Validators.required, Validators.min(0.01)]],
      minimumQuantity: [1, [Validators.required, Validators.min(1)]],
      discountRange: [0, [Validators.min(0), Validators.max(100)]],
      imageUrl: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.username = this.authService.getUsername();

    if (this.isEditMode && this.product) {
      this.populateForm();
    }
  }

  private populateForm(): void {
    if (this.product) {
      this.productForm.patchValue({
        category: this.product.category,
        name: this.product.name,
        price: this.product.price,
        minimumQuantity: this.product.minimumQuantity,
        discountRange: this.product.discountRange,
        imageUrl: this.product.imageUrl
      });
    }
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const productData: ProductCreate = {
        category: this.productForm.get('category')?.value,
        name: this.productForm.get('name')?.value,
        price: parseFloat(this.productForm.get('price')?.value),
        minimumQuantity: parseInt(this.productForm.get('minimumQuantity')?.value),
        discountRange: parseFloat(this.productForm.get('discountRange')?.value) || 0,
        imageUrl: this.productForm.get('imageUrl')?.value
      };

      this.formSubmit.emit(productData);
    } else {
      Object.keys(this.productForm.controls).forEach(key => {
        this.productForm.get(key)?.markAsTouched();
      });
    }
  }

  calculatePreviewPrice(): string {
    const price = parseFloat(this.productForm.get('price')?.value) || 0;
    const discountRange = parseFloat(this.productForm.get('discountRange')?.value) || 0;

    if (price <= 0) return '0.00';

    const discountAmount = (price * discountRange) / 100;
    const finalPrice = price - discountAmount;

    return finalPrice.toFixed(2);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}