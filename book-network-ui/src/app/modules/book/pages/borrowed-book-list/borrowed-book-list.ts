import { ChangeDetectorRef,Component, OnInit } from '@angular/core';
import { NgForOf, NgIf } from "@angular/common";
import { BorrowedBookResponse, FeedbackRequest, PageResponseBorrowedBookResponse } from '../../../../services/models';
import { BookService } from '../../../../services/services/book.services';
import { FormsModule } from '@angular/forms';
import { Rating } from "../../components/rating/rating";
import { FeedbackService } from '../../../../services/services/feedback.service';


@Component({
  selector: 'app-borrowed-book-list',
  imports: [NgForOf, NgIf, FormsModule, Rating],
  templateUrl: './borrowed-book-list.html',
  styleUrl: './borrowed-book-list.scss',
})
export class BorrowedBookList implements OnInit{
  borrowedBooks: PageResponseBorrowedBookResponse = {};
  feedbackRequest: FeedbackRequest = {
    bookId: 0, 
    comments: '',
    note: 0
  };
  selectedBook: BorrowedBookResponse | undefined = undefined;
  page: number = 0
  size: number = 5

  constructor(
    private bookService: BookService,
    private cd: ChangeDetectorRef,
    private feedbackService: FeedbackService
  ){}

  ngOnInit(): void {
      this.findAllBorrowedBooks();
  }

  returnBook(withFeedback: boolean){
    this.bookService.returnBorrowBook({
      'book-id': this.selectedBook?.id as number
    }).subscribe({
      next:() =>{
        if(withFeedback){
          this.giveFeedback();
        }
        this.selectedBook = undefined
        this.findAllBorrowedBooks();
      }
    })
  }

  giveFeedback(){
    this.feedbackService.saveFeedback({
      body: this.feedbackRequest
    }).subscribe({
      next:() =>{
      }
    });
  }

  returnBorrowedBook(book: BorrowedBookResponse){
    this.selectedBook = book;
    this.feedbackRequest.bookId = book.id as number;
  }

  findAllBorrowedBooks(){
    this.bookService.findAllBorrowedBooks({
      page: this.page,
      size: this.size
    }).subscribe({
      next: (resp) =>{
        this.borrowedBooks = resp;
        this.cd.detectChanges();
      }
    })
  }

    goToFirstPage(){
    this.page = 0;
    this.findAllBorrowedBooks();
  }

  goToPreviousPage(){
    this.page--;
    this.findAllBorrowedBooks();
  }

  goToPage(page: number){
    this.page = page;
    this.findAllBorrowedBooks();
  }

  goToNextPage(){
    this.page++;
    this.findAllBorrowedBooks();
  }

  goToLastPage(){
    this.page = this.borrowedBooks.totalPages as number -1;
    this.findAllBorrowedBooks();
  }

  get isLastPage(): boolean{
    return this.page == this.borrowedBooks.totalPages as number - 1
  }
}
