import { useState, useEffect } from "react";
import axios from "axios";

export default function Form() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [people, setPeople] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5280/api/people").then((response) => {
      setPeople(response.data);
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    const person = { name, age };
    axios
      .post("http://localhost:5280/api/person", person)
      .then((response) => {
        setPeople((prevState) => [...prevState, response.data]);
        setName("");
        setAge("");
      })
      .finally(() => {
        setSaving(false);
      });
  };

  return (
    <div>
      <form>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Name"
        />
        <label htmlFor="age">Age</label>
        <input
          id="age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          type="number"
          placeholder="Age"
        />
        <button disabled={saving} onClick={handleSubmit} type="submit">
          {saving ? "Saving..." : "Add Person"}
        </button>
      </form>
      <ul>
        <h3>People</h3>
        {people.map((person, index) => (
          <li key={index}>
            {person.name} - {person.age} years old
          </li>
        ))}
      </ul>
    </div>
  );
}
