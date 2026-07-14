import React from 'react'
import NavigationBar from './NavigationBar'

const Home = () => {
  return (
    <>
    <NavigationBar />

    <div className="container mt-5">
      <h1 className="text-center">PET BOARDING APP</h1>

      <h2 className="text-center mt-4">
        Welcome to Our PET BOARDING  App
      </h2>

      <p className="mt-3 text-center">
       App Description

        Pet Boarding Management System is a web-based application developed to simplify the management of pet boarding reservations and customer information. The system allows pet owners to register boarding bookings, provide pet and owner details, schedule check-in and check-out dates, and maintain all booking records in a centralized MongoDB database. It provides an intuitive interface for adding, viewing, updating, and deleting booking information, ensuring efficient management of pets, kennel allocations, and boarding services.

      </p>
    </div>
    </>
  )
}

export default Home