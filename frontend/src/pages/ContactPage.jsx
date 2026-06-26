import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/contact.css";

function ContactPage() {

    const [formData, setFormData] = useState({
        name:"",
        email:"",
        subject:"",
        message:""
    });

    const [success,setSuccess] = useState("");

    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=(e)=>{

        e.preventDefault();

        if(
            !formData.name ||
            !formData.email ||
            !formData.subject ||
            !formData.message
        ){
            alert("Please fill all fields");
            return;
        }

        setSuccess("Message Sent Successfully!");

        setFormData({
            name:"",
            email:"",
            subject:"",
            message:""
        });

    };

    return(

        <>
        <Navbar/>

        <div className="contact-container">

            <h1>Contact Us</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    placeholder="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                />

                <textarea
                    rows="5"
                    placeholder="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                />

                <button type="submit">
                    Send Message
                </button>

            </form>

            {success && <p className="success">{success}</p>}

        </div>

        <Footer/>

        </>
    )

}

export default ContactPage;