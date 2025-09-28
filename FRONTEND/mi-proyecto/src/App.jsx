import { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL =  "http://localhost:3000/usuarios";

const App = () => {
  const [items, setItems] = useState([]);
  const [newnombre, setNewNombre] = useState("");
  const [newemail, setNewEmail] = useState("");

  useEffect(() => {
    axios
      .get(BASE_URL)
      .then((response) => {
        setItems(response.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener los items:", error);
      });
  }, []);

  const handleCreate = () => {
    if (newnombre.trim() === "" || newemail.trim() === "") return;

    axios
      .post(BASE_URL,{
        nombre: newnombre,
        email: newemail,
      })
      .then((response) => {
        setItems((prevItems) => [...prevItems, response.data]);
        setNewNombre("");
        setNewEmail("");
      })
      .catch((error) => {
        console.error("Error al crear el item:", error);
      });
  };

  const handleDelete = (id) => {
    axios
      .delete(`${BASE_URL}/delete/${id}`)
      .then(() => {
        setItems((prevItems) => prevItems.filter((item) => item.id !== id));
      })
      .catch((error) => {
        console.error("Error al eliminar el item:", error);
      });
  };

  const handleUpdate = (id, nombre, email) => {
    const newNombre = prompt("Ingrese el nuevo nombre:", nombre);
    const newEmail = prompt("Ingrese el nuevo email:", email);

    if (newNombre !== null && newEmail !== null) {
      axios
        .put(`${BASE_URL}/${id}`, {
          nombre: newNombre,
          email: newEmail,
        })
        .then(() => {
          setItems((prevItems) =>
            prevItems.map((item) =>
              item.id === id
                ? { ...item, nombre: newNombre, email: newEmail }
                : item
            )
          );
        })
        .catch((error) => {
          console.error("Error al actualizar el item:", error);
        });
    }
  };

  return (
    <div>
      <h1>CRUD con React y MySQL</h1>
      <input
        type="text"
        value={newnombre}
        onChange={(e) => setNewNombre(e.target.value)}
        placeholder="Nombre"
      />
      <input
        type="text"
        value={newemail}
        onChange={(e) => setNewEmail(e.target.value)}
        placeholder="Email"
      />
      <button onClick={handleCreate}>Crear</button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span style={{ marginRight: "10px" }}>{item.id}</span>
            <span style={{ marginRight: "10px" }}>{item.nombre}</span>
            <span style={{ marginRight: "10px" }}>{item.email}</span>
            <button
              onClick={() => handleUpdate(item.id, item.nombre, item.email)}
            >
              Actualizar
            </button>
            <button onClick={() => handleDelete(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;