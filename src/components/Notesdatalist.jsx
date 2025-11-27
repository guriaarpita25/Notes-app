import React from 'react';

const Notesdatalist = ({ notes, delNotes }) => {
  return (
    <>
      <ul className="mt-6 space-y-4 flex flex-col items-center w-[60%]">
        {notes.map((item) => (
          <li
            key={item.id}
            className="bg-white w-full max-w-xl px-5 py-4 rounded-xl shadow-sm border border-gray-200 flex justify-between items-start"
          >
            <div className="flex flex-col">
              <span className="text-gray-900 font-semibold text-lg">{item.title}</span>
              <span className="text-gray-600 text-sm mt-1">{item.desc}</span>
            </div>

            <button
              onClick={() => delNotes(item.id)}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-medium"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Notesdatalist;
