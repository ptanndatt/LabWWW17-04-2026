package com.example.bookapi.service;

import com.example.bookapi.entity.Book;
import com.example.bookapi.repository.BookRepository;
import org.springframework.stereotype.Service;

import java.time.Year;
import java.util.List;
import java.util.Optional;

@Service
public class BookService {

    private final BookRepository repository;

    public BookService(BookRepository repository) {
        this.repository = repository;
    }

    public List<Book> getAllBooks() {
        return repository.findAll();
    }

    public Optional<Book> getBookById(Long id) {
        return repository.findById(id);
    }

    public Book saveBook(Book book) {
        validateBook(book);
        return repository.save(book);
    }

    public Book updateBook(Long id, Book newBook) {
        validateBook(newBook);

        return repository.findById(id).map(book -> {
            book.setTitle(newBook.getTitle());
            book.setAuthor(newBook.getAuthor());
            book.setCategory(newBook.getCategory());
            book.setPublisher(newBook.getPublisher());
            book.setPublishedYear(newBook.getPublishedYear());
            book.setQuantity(newBook.getQuantity());
            book.setDescription(newBook.getDescription());
            book.setImageUrl(newBook.getImageUrl());
            return repository.save(book);
        }).orElseThrow(() -> new RuntimeException("Không tìm thấy sách có id = " + id));
    }

    public void deleteBook(Long id) {
        repository.deleteById(id);
    }

    public List<Book> searchBooks(String keyword) {
        return repository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                keyword, keyword, keyword
        );
    }

    private void validateBook(Book book) {
        if (book.getTitle() == null || book.getTitle().trim().isEmpty()) {
            throw new RuntimeException("Title không được rỗng");
        }

        if (book.getAuthor() == null || book.getAuthor().trim().isEmpty()) {
            throw new RuntimeException("Author không được rỗng");
        }

        if (book.getQuantity() != null && book.getQuantity() < 0) {
            throw new RuntimeException("Quantity không được âm");
        }

        int currentYear = Year.now().getValue();
        if (book.getPublishedYear() != null &&
                (book.getPublishedYear() < 0 || book.getPublishedYear() > currentYear)) {
            throw new RuntimeException("Published year không hợp lệ");
        }
    }
}