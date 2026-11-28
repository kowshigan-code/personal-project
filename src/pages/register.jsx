
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { registerschema } from './registerschema'

function Register() {
    const navigate = useNavigate()

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    })

    function onsubmit1(data) {
        console.log(data)
        alert("Registration Successful")

        navigate("/login", {
            state: data
        })
    }

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">

            <div className="bg-white w-full max-w-5xl rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

                <div className="bg-blue-700 text-white p-10 flex flex-col justify-center">

                    <h1 className="text-4xl font-bold mb-5">
                        RideMate
                    </h1>

                    <h2 className="text-2xl font-semibold mb-4">
                        Travel Together.
                    </h2>

                    <p className="text-blue-100 leading-7">
                        Find your perfect ride, share travel costs and
                        connect with people going your way.
                    </p>

                    <p className="mt-10 text-sm text-blue-200">
                        Your journey starts here!
                    </p>

                </div>

                <div className="p-8 md:p-12">

                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        Create Account
                    </h2>

                    <p className="text-gray-500 mb-8">
                        Register to get started with RideMate.
                    </p>

                    <form onSubmit={handleSubmit(onsubmit1)}>

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            {...register("name")}
                            className="w-full border border-gray-300 rounded-lg p-3 mb-1 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600"
                        />

                        <p className="text-red-500 text-sm mb-4">
                            {errors.name?.message}
                        </p>

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            {...register("email")}
                            className="w-full border border-gray-300 rounded-lg p-3 mb-1 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600"
                        />

                        <p className="text-red-500 text-sm mb-4">
                            {errors.email?.message}
                        </p>

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Create a password"
                            {...register("password")}
                            className="w-full border border-gray-300 rounded-lg p-3 mb-1 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600"
                        />

                        <p className="text-red-500 text-sm mb-4">
                            {errors.password?.message}
                        </p>

                        <button
                            type="submit"
                            className="w-full bg-blue-700 text-white p-3 rounded-lg font-semibold hover:bg-blue-800 transition mt-3"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="text-center text-gray-500 text-sm mt-6">
                        Welcome to RideMate!
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Register
