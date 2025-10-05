function TicketCard({ from, to, date, price }) {
  return (
    <div className="ticket-card">
      <h3>{from} → {to}</h3>
      <p>Ұшу күні: {date}</p>
      <p>Бағасы: <strong>{price}</strong></p>
      <button>Таңдау</button>
    </div>
  );
}

export default TicketCard;
