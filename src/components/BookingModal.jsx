import { useState } from "react";

function BookingModal({ hotel, onClose }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        checkIn: "",
        checkOut: "",
        guests: 1,
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const confirmBooking = () => {
        if (
            !form.name ||
            !form.email ||
            !form.phone ||
            !form.checkIn ||
            !form.checkOut
        ) {
            alert("Please fill all fields.");
            return;
        }

        const bookings =
            JSON.parse(localStorage.getItem("bookings")) || [];

        bookings.push({
            id: Date.now(),
            hotelId: hotel.id,
            hotelName: hotel.name,
            hotelImage: hotel.thumbnail,
            hotelLocation: hotel.location,
            hotelPrice: hotel.price,
            ...form,
            status: "Confirmed",
        });

        localStorage.setItem(
            "bookings",
            JSON.stringify(bookings)
        );

        alert("🎉 Booking Confirmed Successfully!");

        // window.location.href = "/bookings";

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

            <div className="bg-white rounded-3xl p-8 w-[450px]">

                <h2 className="text-3xl font-bold mb-6">
                    Book {hotel.name}
                </h2>

                <div className="space-y-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone"
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="date"
                        name="checkIn"
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="date"
                        name="checkOut"
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="number"
                        name="guests"
                        min="1"
                        placeholder="Guests"
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <div className="flex gap-4 mt-6">

                        <button
                            onClick={confirmBooking}
                            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                        >
                            Confirm Booking
                        </button>

                        <button
                            onClick={onClose}
                            className="flex-1 border py-3 rounded-lg"
                        >
                            Cancel
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default BookingModal;