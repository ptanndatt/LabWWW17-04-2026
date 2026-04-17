import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function BookEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    publisher: "",
    publishedYear: "",
    quantity: 0,
    description: "",
    imageUrl: ""
  });

  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    if (id) {
      api.get(`/books/${id}`).then((res) => {
        setBook(res.data);
        setPreviewImage(res.data.imageUrl || "");
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setPreviewImage(previewUrl);

    setBook({
      ...book,
      imageUrl: `/images/${file.name}`
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await api.put(`/books/${id}`, book);
        alert("Cập nhật thành công");
      } else {
        await api.post("/books", book);
        alert("Thêm thành công");
      }

      navigate("/");
    } catch (error) {
      alert("Có lỗi xảy ra khi lưu dữ liệu");
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>{id ? "Cập nhật sách" : "Thêm sách"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="title"
          placeholder="Tên sách"
          value={book.title}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          name="author"
          placeholder="Tác giả"
          value={book.author}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-2"
          name="category"
          placeholder="Thể loại"
          value={book.category}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="publisher"
          placeholder="Nhà xuất bản"
          value={book.publisher}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="publishedYear"
          placeholder="Năm xuất bản"
          value={book.publishedYear}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          type="number"
          name="quantity"
          placeholder="Số lượng"
          value={book.quantity}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <input
          className="form-control mb-2"
          name="imageUrl"
          placeholder="Đường dẫn ảnh, ví dụ /images/book1.jpg"
          value={book.imageUrl}
          onChange={handleChange}
        />

        {previewImage && (
          <div className="mb-3">
            <img
              src={previewImage}
              alt="Preview"
              width="150"
              height="200"
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />
          </div>
        )}

        <textarea
          className="form-control mb-2"
          name="description"
          placeholder="Mô tả"
          value={book.description}
          onChange={handleChange}
        ></textarea>

        <button className="btn btn-primary">
          {id ? "Cập nhật" : "Thêm mới"}
        </button>
      </form>
    </div>
  );
}

export default BookEdit;