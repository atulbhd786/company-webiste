import { useEffect, useState } from "react";
import api from "../services/api";

function AdminTable() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/contact/all")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Message</th>
        </tr>
      </thead>
      <tbody>
        {data.map((d, i) => (
          <tr key={i}>
            <td>{d.name}</td>
            <td>{d.email}</td>
            <td>{d.phone}</td>
            <td>{d.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AdminTable;
