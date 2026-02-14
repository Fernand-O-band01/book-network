package com.fer.book_network.book;

import com.fer.book_network.file.FileUtils;
import com.fer.book_network.history.BookTransactionHistory;
import org.springframework.stereotype.Service;

@Service
public class BookMapper {
    public Book toBook(BookRequest request) {
        return Book.builder()
                .id(request.id())
                .title(request.tittle())
                .authorName(request.authorName())
                .synopsis(request.synopsis())
                .isbn(request.isbn())
                .archived(false)
                .shareable(request.shareable())
                .build();
    }

    public BookResponse toBookResponse(Book book) {

        String coverData = book.getBookCover();
        byte[] finalCover = null;

        if (coverData != null) {
            // Si el contenido es largo o empieza con el patrón Base64
            if (coverData.length() > 255 || coverData.startsWith("/")) {
                try {
                    // Limpiamos espacios y decodificamos
                    finalCover = java.util.Base64.getDecoder().decode(coverData.trim());
                } catch (IllegalArgumentException e) {
                    // Si el Base64 sigue estando roto, evitamos el Error 500
                    System.err.println("Error decodificando Base64 para el libro: " + book.getId());
                    finalCover = null;
                }
            } else {
                // Si es un nombre de archivo (ej: "foto.jpg"), leemos de la carpeta uploads
                finalCover = FileUtils.readFileFromLocation(coverData);
            }
        }

        return BookResponse.builder()
                .id(book.getId())
                .title(book.getTitle())
                .authorName(book.getAuthorName())
                .isbn(book.getIsbn())
                .synopsis(book.getSynopsis())
                .rate(book.getRate())
                .archived(book.isArchived())
                .shareable(book.isShareable())
                .owner(book.getOwner().fullname())
                .cover(finalCover) // Esto envía el byte[] que Angular espera
                .build();
    }

    public BorrowedBookResponse toBorrowedBookResponse(BookTransactionHistory history) {
        return BorrowedBookResponse.builder()
                .id(history.getBook().getId())
                .title(history.getBook().getTitle())
                .authorName(history.getBook().getAuthorName())
                .isbn(history.getBook().getIsbn())
                .rate(history.getBook().getRate())
                .returned(history.isReturned())
                .returnedApproved(history.isReturnedApproved())
                .build();
    }
}
