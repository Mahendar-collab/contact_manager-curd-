import React,{useEffect, useState} from 'react'


const ContactForm = ({onSubmit,existing}) => {
    const [name,setName] = useState("")
    const [phone,setPhone] = useState("")
    const [email,setEmail] = useState("")

    useEffect(()=>{
      if(existing){
        setName(existing.name),
        setPhone(existing.phone),
        setEmail(existing.email)
      }
    },[existing])

    const handleSubmit = (e)=>{
        e.preventDefault();
        onSubmit({name,phone,email})
        setName("")
        setPhone("")
        setEmail("")
    }
  return (
    <form onSubmit={handleSubmit}>
        <input type="text" value={name} placeholder='Enter Name' onChange={(e)=>(setName(e.target.value))}/>
        <input type="text" value={phone} placeholder='Enter Phone' onChange={(e)=>(setPhone(e.target.value))}/>
        <input type="email" value={email} placeholder='Enter Email' onChange={(e)=>(setEmail(e.target.value))}/>
        <button type='submit'>{existing?"Update":"Add"}</button>
    </form>
  )
}

export default ContactForm