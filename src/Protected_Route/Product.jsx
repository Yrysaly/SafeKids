import { useParams } from "react-router-dom";

export default function Product() {
  const { id } = useParams();

  return (
    <div>
      <h2>Динамикалық бет</h2>
      <p>ID: {id}</p>
    </div>
  );
}