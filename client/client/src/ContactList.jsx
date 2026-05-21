import React from 'react'

const ContactList = ({contacts,onDelete,onEdit}) => {
  return (
   <div>
      <h1>All Contacts</h1>
      <ul>
        {contacts.map((c)=>(
          <li key={c._id}>
            <strong>{c.name}</strong> - {c.phone} - {c.email}
            <button style={{backgroundColor:"yellow", borderWidth:"0px", color:"white", marginRight:"40px"}} onClick={()=>onEdit(c)}>Edit</button>
            <button style={{backgroundColor:"red", borderWidth:"0px", color:"white"}} onClick={()=>onDelete(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
   </div>
  )
}

export default ContactList