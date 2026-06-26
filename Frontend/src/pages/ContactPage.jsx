import { useState } from "react";

function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [success, setSuccess] = useState(false);
    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }
    function handleSubmit(e) {
        e.preventDefault();
        if (
            !form.name ||
            !form.email ||
            !form.subject ||
            !form.message
        ) {
            alert("Fill all fields");
            return;
        }
        setSuccess(true);
    }
    return (
        <div className="p-10">
            <h1 className="text-3xl">
                Contact Us
            </h1>
            <form onSubmit={handleSubmit}
                className="flex flex-col gap-3 mt-5">
                <input
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                />
                <input
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />
                <input
                    name="subject"
                    placeholder="Subject"
                    onChange={handleChange}
                />
                <textarea
                    name="message"
                    placeholder="Message"
                    onChange={handleChange}
                />
                <button className="bg-blue-500 text-white p-2">
                    Submit
                </button>
            </form>
            {
                success &&
                <p className="text-green-600 mt-3">
                    Message Submitted Successfully
                </p>
            }

        </div>
    )
}


export default ContactPage;