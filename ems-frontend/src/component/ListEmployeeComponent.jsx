import React from 'react'

const ListEmployeeComponent = () => {

    const dummyData  = [
        {
        "id":1,
        "firstName":"Black",
        "lastName":"Panther",
        "email":"blackpanther@wakandaking.com"
        },

        {
        "id":2,
        "firstName":"Doctor",
        "lastName":"Banner",
        "email":"doctorbanner@starkindustires.com"
        },
        {
        "id":3,
        "firstName":"Star",
        "lastName":"lord",
        "email":"starlord@gog.com"
        }
    ] 

     

  return (
    <div className='container'>
       <h2 className='text-center'>List of Employees</h2>

        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                <th>Employee ID</th>
                <th>Employee First Name</th>
                <th>Employee Last Name</th>
                <th>Employee Email Name</th>
                </tr>
            </thead>  

            <tbody>
                {
                    dummyData.map(employee=>
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td>
                        </tr>
                    )
                }
            </tbody>
        </table>



    </div>
  )
}

export default ListEmployeeComponent
