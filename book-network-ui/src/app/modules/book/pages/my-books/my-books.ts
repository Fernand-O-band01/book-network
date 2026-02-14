import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BookService } from '../../../../services/services/book.services';
import { BookResponse, PageResponseBookResponse } from '../../../../services/models';
import { NgForOf, NgIf } from '@angular/common';
import { BookCard } from "../../components/book-card/book-card";

@Component({
  selector: 'app-my-books',
  imports: [NgForOf, BookCard, RouterLink],
  templateUrl: './my-books.html',
  styleUrl: './my-books.scss',
})
export class MyBooks implements OnInit{
 bookResponse: PageResponseBookResponse = {};
  public page = 0;
  public size = 5;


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
    this.bookService.findAllBooksByOwner({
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

  archiveBook(book: BookResponse){
    this.bookService.updateArchivedStatus({
      'book-id': book.id as number
    }).subscribe({
      next: ()=>{
          book.archived = !book.archived;
          this.cd.detectChanges();
      },
    });
  }

  shareBook(book: BookResponse){
    this.bookService.updateShareableStatus({
      'book-id': book.id as number
    }).subscribe({
      next: () =>{
        book.shareable= !book.shareable;
        this.cd.detectChanges();
      }
    });
  }

  editBook(book: BookResponse){
    this.router.navigate(['books', 'manage', book.id])
  }

  get isLastPage(): boolean{
    return this.page == this.bookResponse.totalPages as number - 1
  }
}
