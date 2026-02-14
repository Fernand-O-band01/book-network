import { Component, Input, Output, EventEmitter } from '@angular/core';
import { BookResponse } from '../../../../services/models';
import { NgIf } from "@angular/common";
import { Rating } from "../rating/rating";


@Component({
  selector: 'app-book-card',
  imports: [NgIf, Rating],
  templateUrl: './book-card.html',
  styleUrl: './book-card.scss',
})
export class BookCard {

  private _book: BookResponse = {};
  private _manage: boolean = false;
  private _bookCover: string | undefined;


  @Output() 
  private share: EventEmitter<BookResponse> = new EventEmitter<BookResponse>();
  @Output() 
  private archive: EventEmitter<BookResponse> = new EventEmitter<BookResponse>();
  @Output() 
  private addToWaitingList: EventEmitter<BookResponse> = new EventEmitter<BookResponse>();
  @Output() 
  private borrow: EventEmitter<BookResponse> = new EventEmitter<BookResponse>();
  @Output() 
  private edit: EventEmitter<BookResponse> = new EventEmitter<BookResponse>();
  @Output() 
  private details: EventEmitter<BookResponse> = new EventEmitter<BookResponse>();

  onShowDetails(): void {
    this.details.emit(this._book);
  }

  onBorrow(): void {
    this.borrow.emit(this._book);
  }

  onAddToWaitingList(): void {
    this.addToWaitingList.emit(this._book);
  }

  onEdit(): void { 
    this.edit.emit(this._book);
  }

  onShare(): void {
    this.share.emit(this._book);
  }

  onArchive(): void {
    this.archive.emit(this._book);
  }

  get bookCover(): string | undefined {
    if(this._book.cover){
      return 'data:image/jpeg;base64,' + this._book.cover;
    }
    return this._bookCover;
  }

  get manage(): boolean {
    return this._manage;
  }

  @Input()
  set manage(value: boolean) {
    this._manage = value;
  }

  get book(): BookResponse {
    return this._book;
  }

  @Input()
  set book(value: BookResponse) {
    this._book = value;
  }



}
