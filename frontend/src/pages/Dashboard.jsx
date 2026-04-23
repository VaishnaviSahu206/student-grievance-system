import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [grievances, setGrievances] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // FETCH
  const fetchGrievances = async () => {
    try {
      const res = await axios.get("https://student-grievance-system-vpsy.onrender.com/api/grievances", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setGrievances(res.data);

    } catch (err) {
      alert("Session expired, login again");
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  // ADD
  const addGrievance = async () => {
    try {
      await axios.post(
        "https://student-grievance-system-vpsy.onrender.com/api/grievances",
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchGrievances();

    } catch (err) {
      alert("Error adding grievance");
    }
  };

  // DELETE
  const deleteGrievance = async (id) => {
    try {
      await axios.delete(`https://student-grievance-system-vpsy.onrender.com/api/grievances/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchGrievances();

    } catch (err) {
      alert("Error deleting");
    }
  };
const updateGrievance = async (id, oldTitle, oldDesc) => {
  const newTitle = prompt("Edit title", oldTitle);
  const newDesc = prompt("Edit description", oldDesc);

  if (!newTitle || !newDesc) return;

  try {
    await axios.put(
      `https://student-grievance-system-vpsy.onrender.com/api/grievances/${id}`,
      { title: newTitle, description: newDesc },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchGrievances();

  } catch (err) {
    alert("Error updating grievance");
  }
};
  // PROTECTED ROUTE
  useEffect(() => {
    if (!token) {
      navigate("/");
    } else {
      fetchGrievances();
    }
  }, []);

  const filteredGrievances = grievances.filter((g) =>
  g.title.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div>
      <h2>Dashboard</h2>

      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
  placeholder="Search grievance..."
  onChange={(e) => setSearch(e.target.value)}
/>

      <button onClick={addGrievance}>Add</button>

      {filteredGrievances.map((g) => (
        <div key={g._id}>
          <h4>{g.title}</h4>
          <p>{g.description}</p>

          <button onClick={() => deleteGrievance(g._id)}>
            Delete
          </button>
          <button onClick={() => updateGrievance(g._id, g.title, g.description)}>
  Update
</button>
        </div>
      ))}

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;