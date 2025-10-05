import { useState } from "react";

function SearchForm({ onSearch }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleClick = () => {
    onSearch(from, to, date);
  };

  return (
    <div className="search-form">
      <input type="text" placeholder="Қайдан?" value={from} onChange={(e) => setFrom(e.target.value)} />
      <input type="text" placeholder="Қайда?" value={to} onChange={(e) => setTo(e.target.value)} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <button onClick={handleClick}>Іздеу</button>
    </div>
  );
}

export default SearchForm;
