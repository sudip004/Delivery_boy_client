import React from "react";
import { useNavigate } from "react-router-dom";

const DeliveryBoyLanding = () => {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">

            {/* Navbar */}
            <nav className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-emerald-600">
                    Rider<span className="text-green-500">Hub</span>
                </h1>

                <div className="space-x-4">
                    <button
                        onClick={() => navigate("/signup")}
                        className="px-4 py-2 rounded-lg text-emerald-600 font-medium hover:bg-emerald-100 transition">
                        Login
                    </button>
                    <button
                        onClick={() => navigate("/signup")}
                        className="px-5 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition">
                        Sign Up
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left */}
                <div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
                        Deliver Food,
                        <br />
                        <span className="text-emerald-600">Earn On Your Time</span>
                    </h2>

                    <p className="mt-6 text-gray-600 text-lg">
                        Join our delivery partner network and earn money by delivering
                        food in your city. Flexible hours, fast payouts, and easy onboarding.
                    </p>

                    <div className="mt-8 flex gap-4">
                        <button 
                                  onClick={()=>navigate("/signup")}

                        className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition">
                            Become a Rider
                        </button>
                        <button className="px-6 py-3 border border-emerald-600 text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition">
                            How It Works
                        </button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="flex justify-center">
                    <img
                        src="https://images.unsplash.com/photo-1617088649858-7e1d55f6ad85"
                        alt="Delivery Boy"
                        className="w-full max-w-md rounded-3xl shadow-2xl"
                    />
                </div>
            </section>

            {/* Benefits */}
            <section className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

                    <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-emerald-600">
                            Flexible Hours
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Work anytime — morning, evening, or weekends.
                        </p>
                    </div>

                    <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-emerald-600">
                            Instant Earnings
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Earn per delivery with bonuses and incentives.
                        </p>
                    </div>

                    <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-emerald-600">
                            Easy Onboarding
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Simple signup with basic documents and start delivering.
                        </p>
                    </div>

                </div>
            </section>

            {/* Call to Action */}
            <section className="py-16 text-center bg-emerald-600 text-white">
                <h3 className="text-3xl font-bold">
                    Start Earning Today 🚴‍♂️
                </h3>
                <p className="mt-4 text-emerald-100">
                    Join thousands of delivery partners already earning with us.
                </p>
                <button className="mt-6 px-8 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-gray-100 transition">
                    Sign Up as Rider
                </button>
            </section>

            {/* Footer */}
            <footer className="text-center py-6 text-gray-500">
                © {new Date().getFullYear()} RiderHub. All rights reserved.
            </footer>
        </div>
    );
};

export default DeliveryBoyLanding;
