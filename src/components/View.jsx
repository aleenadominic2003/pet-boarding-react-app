import React, { useEffect, useState } from 'react'

import axios from 'axios'
import NavigationBar from './NavigationBar'

const View = () => {

    const[data,changData]=useState(

        [

            
        ]

    )
    const fetchData = () => {

        axios.post("http://localhost:3000/view").then(

            (response) => {

                changData(response.data)

            }

        ).catch()

    }
    useEffect(

        () => {

            fetchData()

        },[]

    )
  return (
    <div>
        <NavigationBar />
<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

        <div className="row g-3">
           

          <div className="table-responsive">
  <table className="table table-bordered table-striped table-hover">
    <thead className="table-dark">
  <tr>
    <th>Booking ID</th>
    <th>Pet Name</th>
    <th>Pet Type</th>
    <th>Breed</th>
    <th>Age</th>
    <th>Weight (kg)</th>
    <th>Vaccination Status</th>
    <th>Owner Name</th>
    <th>Owner Phone</th>
    <th>Owner Email</th>
    <th>Check-In Date</th>
    <th>Check-Out Date</th>
    <th>Kennel Number</th>
    <th>Action</th>
  </tr>
</thead>

<tbody>
  {data.map((value, index) => (
    <tr key={index}>
      <td>{value.BookingID}</td>
      <td>{value.PetName}</td>
      <td>{value.PetType}</td>
      <td>{value.Breed}</td>
      <td>{value.Age}</td>
      <td>{value.Weight}</td>
      <td>{value.VaccinationStatus}</td>
      <td>{value.OwnerName}</td>
      <td>{value.OwnerPhone}</td>
      <td>{value.OwnerEmail}</td>
      <td>{value.CheckInDate}</td>
      <td>{value.CheckOutDate}</td>
      <td>{value.KennelNumber}</td>

      <td>
        <button className="btn btn-primary btn-sm">
          View Details
        </button>
      </td>
    </tr>
  ))}
</tbody>
  </table>
</div>

            
           
        </div>

        </div>
    </div>
</div>


    </div>
  )
}

export default View