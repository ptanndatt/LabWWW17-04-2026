import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookList from "./pages/BookList";
import BookDetail from "./pages/BookDetail";
import BookEdit from "./pages/BookEdit";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/add" element={<BookEdit />} />
        <Route path="/edit/:id" element={<BookEdit />} />
        <Route path="/detail/:id" element={<BookDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;