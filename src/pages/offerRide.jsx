
import { useState } from 'react'

function OfferRide() {

    const [ride, setRide] = useState({
        from: "",
        to: "",
        time: "",
        seats: ""
    })

    function handleChange(e) {
        setRide({
            ...ride,
            [e.target.name]: e.target.value
        })
    }

    function handlesubmit(e) {
        e.preventDefault()
        console.log(ride)
        alert("Ride details submitted")
    }

    return (
        <div className="page">
            <h1>Offer a Ride</h1>

            <form onSubmit={handlesubmit}>

                <input name="from" placeholder="From" onChange={handleChange} required />

                <input name="to" placeholder="To" onChange={handleChange} required />

                <input name="time" type="time" onChange={handleChange} required />

                <input name="seats" type="number" placeholder="Available seats" onChange={handleChange} required />

                <button type="submit">Submit</button>

            </form>
        </div>
    )
}

export default OfferRide
