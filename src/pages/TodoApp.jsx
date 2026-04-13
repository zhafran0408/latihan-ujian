import React, { useState } from "react"; // Tambahin useState di sini
import { useSelector, useDispatch } from "react-redux";
import { tambahTugas, hapusSemua } from "../features/todo/todoSlice";

const TodoApp = () => {
  const [inputTugas, setInputTugas] = useState("");

  const listTugas = useSelector((state) => state.todo.listTugas);
  const dispatch = useDispatch();

  const handleTambah = () => {
    if (inputTugas.trim() !== "") {
      dispatch(tambahTugas(inputTugas));

      setInputTugas("");
    }
  };

  return (
    <div className="container">
      <h2>Daftar Tugas</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          value={inputTugas}
          onChange={(e) => setInputTugas(e.target.value)}
          placeholder="Tulis tugas di sini..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd",
          }}
        />
        <button onClick={handleTambah} style={{ marginBottom: 0 }}>
          Tambah
        </button>
      </div>

      <button className="btn-delete" onClick={() => dispatch(hapusSemua())}>
        Bersihkan Semua
      </button>

      <ul>
        {listTugas.map((tugas, index) => (
          <li key={index}>✅ {tugas}</li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
