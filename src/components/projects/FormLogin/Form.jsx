import React from 'react';
import ReactDOM from 'react-dom/client';

/**
 * Challenge: add another label and input for the password field
 */

export default function Form() {

    function handleSubmit(formData){
        alert(formData.get("password"))
    }

  return (
    <section className='form-body'>
      <h1 className='form-h1'>Signup form</h1>
      <form action={handleSubmit} className='form-form'>
      {/* <form onSubmit={handleSubmit} method="post" className='form-form'> */}
        <label className='form-label' htmlFor="email">Email:</label>
        <input className='form-input' id="email" type="email" name="email" placeholder="joe@schmoe.com" />
        <br />

        <label className='form-label' htmlFor="password">Password:</label>
        <input className='form-input' id="password" type="password" name="password" />
        
        <button className='form-button'>Submit</button> 
         {/* buttons inside a form element acts as <input type="submit" value="Click"/> */}
      </form>
    </section>
  )
}