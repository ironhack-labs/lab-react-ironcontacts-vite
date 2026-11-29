import Contacts from "./contacts.json"
import { useState } from "react";
import "./App.css";

function App() {

  const [contacts, setContacts] = useState(Contacts.filter((contact, index) => index < 5 ))

  const handleRandomContact = () => {
    if (contacts.length === Contacts.length) {
      return
    }
    const unselectedContact = Contacts
    .filter((contact) => !contacts.some((selectedContact) => (selectedContact.name === contact.name)))

    const randomContact = unselectedContact[[Math.floor(Math.random() * unselectedContact.length)]]
    const newContacts = [...contacts, randomContact]

    setContacts(newContacts)
  }

  const handleSortName = () => {
    setContacts([...contacts].sort((a, b) => a.name.localeCompare(b.name)))
  }

  const handleSortPopularity = () => {
    setContacts([...contacts].sort((a, b) => b.popularity - a.popularity))
  }

  const deleteContact = (id) => {
    const newContacts = contacts.filter((contact) => !(id === contact.id))

    setContacts(newContacts)
  }

  return (
    <div className="App">
      <h1>LAB | React IronContacts</h1>
      <button onClick={handleRandomContact}> Add Random Contact </button>
      <button onClick={handleSortName}> Sort by name </button>
      <button onClick={handleSortPopularity}> Sort by popularity </button>
      <table className="table">
        <thead>
          <tr className="header">
              <th> Picture </th>
              <th> Name </th>
              <th> Popularity </th>
              <th> Won Oscar </th>
              <th> Won Emmy </th>
              <th> Delete </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id} className="contact">
              <td><img src={contact.pictureUrl} alt={contact.name}/></td>
              <td>{contact.name}</td>
              <td>{contact.popularity}</td>
              <td>{contact.wonOscar ? "🏆" : " "}</td>
              <td>{contact.wonEmmy ? "🌟" : " "}</td>
              <td><button onClick={() => deleteContact(contact.id)}> ✕ </button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
