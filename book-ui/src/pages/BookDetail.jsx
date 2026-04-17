import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    api.get(`/books/${id}`).then((res) => setBook(res.data));
  }, [id]);

  if (!book) return <div className="container mt-4">Đang tải...</div>;

  return (
    <div className="container mt-4">
      <h2>Chi tiết sách</h2>
      <img
        src={book.imageUrl}
        alt={book.title}
        width="220"
        height="300"
        className="mb-3"
        style={{ objectFit: "cover", borderRadius: "8px" }}
        onError={(e) => {
          e.target.src = "/images/default.jpg";
        }}
      />
      <p><b>Tên sách:</b> {book.title}</p>
      <p><b>Tác giả:</b> {book.author}</p>
      <p><b>Thể loại:</b> {book.category}</p>
      <p><b>Nhà xuất bản:</b> {book.publisher}</p>
      <p><b>Năm xuất bản:</b> {book.publishedYear}</p>
      <p><b>Số lượng:</b> {book.quantity}</p>
      <p><b>Mô tả:</b> {book.description}</p>
      <Link to="/" className="btn btn-secondary">Quay lại</Link>
    </div>
  );
}

export default BookDetail;