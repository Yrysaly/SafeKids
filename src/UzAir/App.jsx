import React, { useState } from "react";
import Header from "./Header";
import SearchForm from "./SearchForm";
import TicketList from "./TicketList";
import "./App.css";

function App() {
  const [searchData, setSearchData] = useState({
    from: "",
    to: "",
    date: ""
  });

  const [tickets] = useState([
    { id: 1, from: "Алматы", to: "Астана", date: "2025-08-03", price: "20000₸" },
    { id: 2, from: "Астана", to: "Бішкек", date: "2025-08-04", price: "17000₸" },
    { id: 3, from: "Алматы", to: "Шымкент", date: "2025-08-03", price: "15000₸" },
    { id: 4, from: "Атырау", to: "Алматы", date: "2025-08-05", price: "25000₸" },
  ]);

  const handleSearch = (from, to, date) => {
    setSearchData({ from, to, date });
  };

  const filteredTickets = tickets.filter(ticket =>
    (!searchData.from || ticket.from.toLowerCase().includes(searchData.from.toLowerCase())) &&
    (!searchData.to || ticket.to.toLowerCase().includes(searchData.to.toLowerCase())) &&
    (!searchData.date || ticket.date === searchData.date)
  );

  return (
    <div className="app">
      <Header />
      <SearchForm onSearch={handleSearch} />
      <TicketList tickets={filteredTickets} />
    </div>
  );
}

export default App;
