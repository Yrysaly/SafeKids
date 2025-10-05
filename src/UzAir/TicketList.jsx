import TicketCard from "./TicketCard";

function TicketList({ tickets }) {
  if (tickets.length === 0) {
    return <p style={{ textAlign: "center" }}>Билеттер табылмады.</p>;
  }

  return (
    <div className="ticket-list">
      {tickets.map(ticket => (
        <TicketCard key={ticket.id} {...ticket} />
      ))}
    </div>
  );
}

export default TicketList;
