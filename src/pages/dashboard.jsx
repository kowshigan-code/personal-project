
import { useLocation, useNavigate } from 'react-router-dom'

function Dashboard() {

    const location = useLocation()
    const navigate = useNavigate()

    const userdata = location.state

    return (
        <div className="dashboard">

            <h1>RideMate</h1>

            <h2>Welcome {userdata?.name}</h2>

            <p>Your journey starts here!</p>

            <div className="menu">

                <button onClick={() => navigate("/findrides")}>
                    Find Rides
                </button>

                <button onClick={() => navigate("/offerride")}>
                    Offer a Ride
                </button>

                <button onClick={() => navigate("/myrides")}>
                    My Rides
                </button>

                <button onClick={() => navigate("/")}>
                    Logout
                </button>

            </div>

        </div>
    )
}

export default Dashboard
