import { useEffect, useState } from "react";
import axios from "axios";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 5;

  const loadData = async () => {
    const res = await axios.get("http://localhost:5000/products", {
      params: { search, startDate, endDate, sort, page, limit },
    });

    setProducts(res.data.data);
    setTotal(res.data.total);
  };

  useEffect(() => {
    loadData();
  }, [search, startDate, endDate, sort, page]);

  return (
    <div style={{ padding: "20px" }}>
      <h2> Product List</h2>

      <input placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

      <input type="date" onChange={(e) => setStartDate(e.target.value)} />
      <input type="date" onChange={(e) => setEndDate(e.target.value)} />

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="price">Price ↑</option>
        <option value="date">Date ↓</option>
      </select>

      <table border="1" cellPadding="8" width="80%" style={{ marginTop: "15px" }}>
        <thead>
          <tr>
            <th>Name</th><th>Category</th><th>Price</th><th>Date</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.price}</td>
              <td>{new Date(p.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>


      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
      <span> {page} </span>
      <button disabled={page * limit >= total} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default ProductsPage;
