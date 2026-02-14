import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookService } from '../../../../services/services/book.services';
import { BookResponse, PageResponseBookResponse } from '../../../../services/models';
import { NgForOf, NgIf } from '@angular/common';
import { BookCard } from "../../components/book-card/book-card";


@Component({
  selector: 'app-book-list',
  imports: [NgForOf, BookCard, NgIf],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss',
})
export class BookList implements OnInit {
  bookResponse: PageResponseBookResponse = {};
  public page = 0;
  public size = 4;
  public message = '';
  public level: string = 'success' 


  constructor(
    private bookService: BookService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {

  }

  goToFirstPage(){
    this.page = 0;
    this.findAllBooks();
  }

  goToPreviousPage(){
    this.page--;
    this.findAllBooks();
  }

  goToPage(page: number){
    this.page = page;
    this.findAllBooks();
  }

  goToNextPage(){
    this.page++;
    this.findAllBooks();
  }

  goToLastPage(){
    this.page = this.bookResponse.totalPages as number -1;
    this.findAllBooks();
  }

  ngOnInit(): void {
    this.findAllBooks();

  }
  findAllBooks() {
    this.bookService.findAllBooks({
      page: this.page,
      size: this.size
    }).subscribe({
      next: (books) => {
        this.bookResponse = books;
        this.cd.detectChanges();
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  borrowBook(book: BookResponse){
    this.message = '';
    this.bookService.borrowBook({
      'book-id': book.id as number
    }).subscribe({
      next: ()=> {
        this.level = 'success';
        this.message = 'Book succesfully added to your list';
      },
      error: (err) =>{
        console.log(err);
        this.level = 'error';
  
        if (err.error && err.error.error) {
            this.message = err.error.error;
        } else {
            this.message = err.message || 'Ocurrió un error inesperado';
          }
        this.cd.detectChanges();
      }
    });
  }

  get isLastPage(): boolean{
    return this.page == this.bookResponse.totalPages as number - 1
  }
}