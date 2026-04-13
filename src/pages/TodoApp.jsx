import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { tambahTugas, hapusSemua } from '../features/todo/todoSlice';

const TodoApp = () => {
  const listTugas = useSelector((state) => state.todo.listTugas);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h2>Daftar Tugas</h2>
      <button onClick={() => dispatch(tambahTugas("Belajar React"))}>
        Tambah Tugas Belajar
      </button>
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