import React from "react";

function Note(comp) {
    function clickButton() {
        comp.onDelete(comp.id);
    }

    return (
        <div className="shadow-gray-400 shadow-md p-10 w-xs float-left flex justify-between flex-col">
            <h1 className="text-lg mb-10">{comp.heading}</h1>
            <p className="text-lg mb-30">{comp.text}</p>
            <button onClick={clickButton} className="bg-green-600 text-white border-none w-10 h-10 cursor-pointer">-</button>
        </div>
    );
}

export default Note;