import React from "react"
import avatar from "../../../assets/icons/user.png"
import Star from "./Star"


export default function Contact() {
    const [contact, setContact] = React.useState({
        firstName: "John",
        lastName: "Doe",
        phone: "+1 (212) 555-1212",
        email: "itsmyrealname@example.com",
        isFavorite: false
    })
    /**
     * Challenge: Fill in the values in the markup
     * using the properties of our state object above
     * (Ignore `isFavorite` for now)
     */

    function toggleFavorite() {
        setContact(prev => ({
            ...prev,
            isFavorite: !prev.isFavorite
        }))
    }

    return (
        <div className="card-body">
            <main className="card-main">
                <article className="card">
                    <img
                        src={avatar}
                        className="avatar"
                        alt="User profile picture of John Doe"
                    />
                    <div className="info">
                        <Star isFilled={contact.isFavorite} handleClick={toggleFavorite}/>
                        <h2 className="name">
                            {contact.firstName +" "+ contact.lastName}
                        </h2>
                        <p className="contact">{contact.phone}</p>
                        <p className="contact">{contact.email}</p>
                    </div>

                </article>
            </main>
        </div>
    )
}
