import React, { useEffect, useState  } from 'react'
import { listEmployees, deleteEmployee } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([]);
    const navigator = useNavigate();

    function getAllEmployees() {
       listEmployees().then((response) => {
            setEmployees(response.data);
       }).catch(error => {
            console.log(error);
       })
    }

    useEffect(() => {   
          getAllEmployees();
    }, [])

    function addNewEmployee() {
        navigator('/add-employee');
        console.log("Add new employee button clicked");
    }   

    function updateEmployee(id) {
        navigator(`/edit-employee/${id}`);
    }

    function removeEmployee(id) {
        //navigator(`/delete-employee/${id}`);
        console.log(`Delete employee with id: ${id}`);

        deleteEmployee(id).then((response) => {
            console.log(response.data);
            getAllEmployees();
            setEmployees(employees.filter(employee => employee.id !== id));
        }).catch(error => {
            console.error('Error deleting employee:', error);
        })  ;
    }


  return (
    <div className='container'>
        <h4 className="text-center"> List of Employees</h4>
        <button className='btn btn-primary mb-2' onClick={addNewEmployee}> Add Employee</button>
        <table className="table table-striped table-bordered">
            <thead>
                <tr>    
                    <th>Employee ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {employees.map(employee => 
                    <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.email}</td>
                        <td>
                        <button className='btn btn-info' onClick={() => updateEmployee(employee.id)}> Update </button>
                        <button className='btn btn-danger' onClick={() => removeEmployee(employee.id)} style={{marginLeft: "10px"}}> Delete </button>   
                        </td>
                    </tr>
                )}
            </tbody>
        </table>

    </div>
  )
}

export default ListEmployeeComponent