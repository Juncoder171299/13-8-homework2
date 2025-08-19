import React, { useState } from 'react';
import './App.css';

function App() {
  // State để lưu trữ thông tin của một người (dưới dạng đối tượng)
  const [person, setPerson] = useState({
    name: '',
    age: '',
    address: '',
    phone: '',
  });

  // State để lưu danh sách tất cả mọi người
  const [peopleList, setPeopleList] = useState([]);

  // Hàm xử lý khi người dùng nhập vào các ô input
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setPerson({ ...person, [name]: value });
  };

  // Hàm xử lý khi người dùng nhấn nút "Thêm"
  const handleAddPerson = () => {
    // Kiểm tra xem tên có được nhập hay không
    if (person.name.trim() === '') {
      alert('Vui lòng nhập tên.');
      return;
    }

    // Thêm người mới vào danh sách và reset lại form
    setPeopleList([...peopleList, person]);
    setPerson({ name: '', age: '', address: '', phone: '' });
  };

  // Hàm xử lý khi người dùng nhấn nút "Xóa"
  const handleDeletePerson = (indexToDelete) => {
    const updatedList = peopleList.filter((_, index) => index !== indexToDelete);
    setPeopleList(updatedList);
  };

  return (
    <div className="container">
      <h1>Quản lý danh bạ</h1>

      <div className="form-container">
        <input
          type="text"
          name="name"
          value={person.name}
          onChange={handleInputChange}
          placeholder="Tên"
        />
        <input
          type="number"
          name="age"
          value={person.age}
          onChange={handleInputChange}
          placeholder="Tuổi"
        />
        <input
          type="text"
          name="address"
          value={person.address}
          onChange={handleInputChange}
          placeholder="Địa chỉ"
        />
        <input
          type="tel"
          name="phone"
          value={person.phone}
          onChange={handleInputChange}
          placeholder="Số điện thoại"
        />
        <button onClick={handleAddPerson}>Thêm liên hệ</button>
      </div>

      <div className="contact-list">
        {peopleList.map((p, index) => (
          <div className="contact-card" key={index}>
            <div className="contact-info">
              <h3>{p.name}</h3>
              <p><strong>Tuổi:</strong> {p.age}</p>
              <p><strong>Địa chỉ:</strong> {p.address}</p>
              <p><strong>SĐT:</strong> {p.phone}</p>
            </div>
            <button className="delete-btn" onClick={() => handleDeletePerson(index)}>
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;