import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function BookList() {
  const [books, setBooks] = useState([]);
  const [keyword, setKeyword] = useState("");

  const loadBooks = async () => {
    const res = await api.get("/books");
    setBooks(res.data);
  };

  const searchBooks = async () => {
    if (!keyword.trim()) {
      loadBooks();
      return;
    }
    const res = await api.get(`/books/search?keyword=${keyword}`);
    setBooks(res.data);
  };

  const deleteBook = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa sách này không?")) {
      await api.delete(`/books/${id}`);
      alert("Xóa thành công");
      loadBooks();
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Quản lý sách</h2>

      <div className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          placeholder="Nhập từ khóa..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className="btn btn-primary" onClick={searchBooks}>Tìm</button>
        <Link to="/add" className="btn btn-success">Thêm sách</Link>
      </div>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Ảnh</th>
            <th>Tên sách</th>
            <th>Tác giả</th>
            <th>Thể loại</th>
            <th>Năm</th>
            <th>Số lượng</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>
                <img
                  src={book.imageUrl}
                  alt={book.title}
                  width="60"
                  height="80"
                  style={{ objectFit: "cover", borderRadius: "4px" }}
                  onError={(e) => {
                    e.target.src = "/images/default.jpg";
                  }}
                />
              </td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.category}</td>
              <td>{book.publishedYear}</td>
              <td>{book.quantity}</td>
              <td>
                <Link to={`/detail/${book.id}`} className="btn btn-info btn-sm me-2">Chi tiết</Link>
                <Link to={`/edit/${book.id}`} className="btn btn-warning btn-sm me-2">Sửa</Link>
                <button className="btn btn-danger btn-sm" onClick={() => deleteBook(book.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;