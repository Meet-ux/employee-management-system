import React, { useState } from 'react'

const EmployeeComponent = () => {

    const [firstName,setFirstName] = useState('')

    const [lastName,setlastName] = useState('')

    const[email,setEmail]= useState('')
 
    function handleFirstName(e){
        setFirstName(e.target.value);
    }
    function handlelastName(e){
        setlastName(e.target.value);
    }

  return (
    <div className='container'>

        <div className='row'>

            <div className='card'>

                <h2 className='text-center'>Add Employee</h2>  

                <div className='card-body'>

                    <form>
                            <div className='form-group mb-2'>
                                <label className='form-label'>First Name:</label>
                                <input 
                                type='text' 
                                placeholder='Enter Employee First Name' 
                                name='firstName' 
                                value={firstName}
                                onChange={handleFirstName}
                                >
                                </input>
                            </div>


                            <div className='form-group mb-2'>
                                <label className='form-label'>Last Name:</label>
                                <input 
                                type='text' 
                                placeholder='Enter Employee last Name' 
                                name='lastName' 
                                value={lastName}
                                onChange={handlelastName}
                                >
                                </input>
                            </div>
                    </form> 

                </div>
                  
            </div>

        </div>

    </div>
  )
}

export default EmployeeComponent
