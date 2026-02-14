import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NgIf, NgForOf } from '@angular/common';
import { BookRequest } from '../../../../services/models';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../../../services/services/book.services';
import { ActivatedRoute, Router } from '@angular/router';
//import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-manage-book',
  imports: [NgIf, NgForOf,FormsModule],
  templateUrl: './manage-book.html',
  styleUrl: './manage-book.scss',
})
export class ManageBook implements OnInit{

  errorMsg: Array<string> = [];
  selectedPicture: string | undefined;
  selectedBookCover: any;
  bookRequest: BookRequest = {
    authorName: '',
    isbn: '',
    synopsis: '',
    tittle: ''
  };

  constructor(
    private bookService: BookService,
    private router: Router,
    private cd: ChangeDetectorRef,
    private activatedRoute: ActivatedRoute
  ){

  }
  ngOnInit(): void {
    const bookId = this.activatedRoute.snapshot.params['bookId'];
    if(bookId){
      this.bookService.findBookById({
        'book-id': bookId
      }).subscribe({
        next: (book) =>{
          this.bookRequest = {
            id: book.id,
            tittle: book.title as string,
            authorName: book.authorName as string,
            isbn: book.isbn as string,
            synopsis: book.synopsis as string,
            shareable: book.shareable
          }
          if(book.cover){
            this.selectedPicture = 'data:image/jpg;base64,' + book.cover
          }
        }
      })
    }
  }

  onFileSelected(event: any){
    this.selectedBookCover = event.target.files[0];
    console.log(this.selectedBookCover)
    if(this.selectedBookCover){
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedPicture = reader.result as string;
      }
      reader.readAsDataURL(this.selectedBookCover);
    }
  }

saveBook() {
  this.errorMsg = []; 

  this.bookService.saveBook({
    body: this.bookRequest
  }).subscribe({
    next: (bookId: number) => {
      if (this.selectedBookCover) {
        this.bookService.uploadBookCoverPicture({
          'book-id': bookId,
          body: {
            file: this.selectedBookCover 
          }
        }).subscribe({
          next: () => {
            this.router.navigate(['/books/my-books']);
          },
          error: (err) => {
            console.error('Error al subir la portada:', err);
            this.router.navigate(['/books/my-books']);
          }
        });
      } else {
        this.router.navigate(['/books/my-books']);
      }
    },
    error: (err) => {
      console.error('Error al guardar el libro:', err);
      this.errorMsg = err.error.validationErrors || [];
      this.cd.detectChanges();
    }
  });
}

}
