import { Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';


@Component({
  selector: 'app-rating',
  imports: [NgFor, NgIf],
  templateUrl: './rating.html',
  styleUrl: './rating.scss',
})
export class Rating {

  @Input()
  rating: number = 0;
  MaxRating: number = 5;

  get fullStars(): number {
    return Math.floor(this.rating);
  }

  get hasHalfStar(): boolean {
    return this.rating % 1 !== 0;
  }

  get emptyStars(): number {
    return this.MaxRating - Math.ceil(this.rating);
  }

}
