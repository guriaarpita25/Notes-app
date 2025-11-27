import React from "react"
import { useState } from "react"

const Notesdataform = ({ addNote }) => {
    const [value, setValue] = useState("");
    const [desc, setDesc] = useState("");
    function handleNote() {
        if (!value.trim() || !desc.trim()) {
            alert("enter full information")         
            return
        }
        addNote({ value, desc })
        setValue("")
        setDesc("")
    }
    return (
        <>
            <div className="flex  flex-col justify-center item-center gap-3 mt-[20px]">
                <input type="text" value={value} placeholder="Enter a title"
                 onChange={(e) => setValue(e.target.value.trimStart())}
                    className="border rounded-md border-gray-300  px-3 py-2 cursor-pointeroutline-none font-serif " />

                <textarea name="text" id="text" placeholder="enter description" rows="4" cols="50"
                    className="border rounded-md border-gray-300  px-3 py-2 cursor-pointeroutline-none font-serif"
                    onChange={(e) => setDesc(e.target.value.trimStart())} value={desc}></textarea>
                <button onClick={handleNote} className="bg-blue-600 rounded-md text-white px-6 py-2 
                rounded-lg hover:bg-blue-700  font-serif w-[20%]">Add</button>
            </div>
        </>
    )
}
export default Notesdataform