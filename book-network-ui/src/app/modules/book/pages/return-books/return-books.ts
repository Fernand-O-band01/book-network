import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { NgForOf, NgIf } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { PageResponseBorrowedBookResponse, BorrowedBookResponse } from '../../../../services/models';
import { BookService } from '../../../../services/services/book.services';

@Component({
  selector: 'app-return-books',
  imports: [NgForOf, NgIf, FormsModule],
  templateUrl: './return-books.html',
  styleUrl: './return-books.scss',
})
export class ReturnBooks implements OnInit{
    message: string = '';
    level: string = 'success';
    returnedBooks: PageResponseBorrowedBookResponse = {};
    page: number = 0
    size: number = 5
  
    constructor(
      private bookService: BookService,
      private cd: ChangeDetectorRef,
    ){}

    findAllReturnedBooks(){
    this.bookService.findAllReturnedBooks({
      page: this.page,
      size: this.size
    }).subscribe({
      next: (resp) =>{
        this.returnedBooks = resp;
        this.cd.detectChanges();
      }
    })
  }


  approvedBookReturn(book: BorrowedBookResponse){
    if(!book.returned){
        this.level = 'error';
        this.message = 'The book is not yet returned'
        this.cd.detectChanges();
      return;
    }
    this.bookService.approveReturnBorrowBook({
      'book-id': book.id as number
    }).subscribe({
      next: () =>{
        this.level = 'success';
        this.message = 'Book returned approved'
        this.findAllReturnedBooks();
        this.cd.detectChanges();
      },
        error: (err) => {
      console.error(err);
      this.message = err.error.error || [];
      this.cd.detectChanges();
    }
    })
  }
  
  ngOnInit(): void {
        this.findAllReturnedBooks();
    }


  goToFirstPage(){
    this.page = 0;
    this.findAllReturnedBooks();
  }

  goToPreviousPage(){
    this.page--;
    this.findAllReturnedBooks();
  }

  goToPage(page: number){
    this.page = page;
    this.findAllReturnedBooks();
  }

  goToNextPage(){
    this.page++;
    this.findAllReturnedBooks();
  }

  goToLastPage(){
    this.page = this.returnedBooks.totalPages as number -1;
    this.findAllReturnedBooks();
  }

  get isLastPage(): boolean{
    return this.page == this.returnedBooks.totalPages as number - 1
  }

}
