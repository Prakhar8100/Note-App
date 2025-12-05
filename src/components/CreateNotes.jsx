import React, { useState } from "react";

function CreateNotes(props) {
    const [note, createNote] = useState({
        heading: "",
        text: ""
    });

    function handleChange(event) {
        const { name, value } = event.target;

        createNote(prevNote => {
            return {
                ...prevNote,
                [name]: value
            };
        });
    }

    function addNote(event) {
        props.add(note);
        createNote({
            heading: "",
            text: ""
        });
        event.preventDefault();
    }

    return (
        <div>
            <form className="w-lg mt-10 mb-6 p-15 shadow-gray-400 shadow-md">
               <div className=" border-0 p-6 outline-0 text-xl resize-none ">
                 <input 
                    name="heading"
                    onChange={handleChange}
                    value={note.heading}
                    placeholder="Heading"
                />
                <textarea
                    name="text"
                    onChange={handleChange}
                    value={note.text}
                    placeholder="Write your note here"
                    rows="3"
                />
               </div>
                <button onClick={addNote} className="bg-green-600 text-white border-none w-10 h-10 cursor-pointer">+</button>
            </form>
        </div>
    );
}

export default CreateNotes;