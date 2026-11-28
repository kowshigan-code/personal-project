
function FindRides() {

    const rides = [
        {
            from: "Coimbatore",
            to: "Pollachi",
            time: "09:00 AM",
            seats: 3
        },
        {
            from: "Pollachi",
            to: "Coimbatore",
            time: "10:30 AM",
            seats: 2
        }
    ]

    return (
        <div className="page">
            <h1>Find Rides</h1>

            {rides.map((ride, index) => (
                <div className="ride" key={index}>
                    <h3>{ride.from} to {ride.to}</h3>
                    <p>Time: {ride.time}</p>
                    <p>Available Seats: {ride.seats}</p>
                </div>
            ))}
        </div>
    )
}

export default FindRides
