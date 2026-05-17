import React from 'react'

import '../styles/Contact.css'

function Contact() {

  return (

    <div className='contact'>

      <div className='contact-box'>

        <h1>Contact Us</h1>

        <input type='text' placeholder='Enter Name' />

        <input type='email' placeholder='Enter Email' />

        <textarea placeholder='Enter Message'></textarea>

        <button>Send Message</button>

      </div>

    </div>

  )

}

export default Contact