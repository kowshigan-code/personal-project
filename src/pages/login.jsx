
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Login() {
    const navigate = useNavigate()
    const location = useLocation()

    const [logindata, setFormdata] = useState({
        username: "",
        password: ""
    })

    function handleChange(e) {
        setFormdata({
            ...logindata,
            [e.target.name]: e.target.value
        })
    }

    function handlesubmit(e) {
        e.preventDefault()

        const registerdata = location.state

        if (
            registerdata &&
            logindata.username === registerdata.email &&
            logindata.password === registerdata.password
        ) {
            navigate("/dashboard", { state: registerdata })
        } else {
            alert("Invalid Credentials")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

                {/* Left Section */}
                <div className="bg-blue-700 text-white p-10 flex flex-col justify-center">

                    <h1 className="text-4xl font-bold mb-4">
                        RideMate
                    </h1>

                    <h2 className="text-2xl font-semibold mb-4">
                        Your Journey, Shared.
                    </h2>

                    <p className="text-blue-100 leading-7">
                        Find affordable rides, connect with fellow travellers
                        and make every journey easier with RideMate.
                    </p>

                    <div className="mt-10 text-sm text-blue-200">
                        Travel together. Save together.
                    </div>

                </div>

                {/* Right Section */}
                <div className="p-8 md:p-12">

                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        Welcome Back
                    </h2>

                    <p className="text-gray-500 mb-8">
                        Login to continue to your account.
                    </p>

                    <form onSubmit={handlesubmit}>

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="username"
                            placeholder="Enter your email"
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-5 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-7 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />

                        <button
                            type="submit"
                            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-200"
                        >
                            Login
                        </button>

                    </form>

                    <p className="text-center text-gray-500 text-sm mt-8">
                        Safe journeys start with RideMate.
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Login
