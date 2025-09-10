// const StudentPromotion = () =>


// {
//    const students = [
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//     "Prajesh Shakya",
//   ];
//      return(
//         <div>
//             <div className="bg-blue-900  flex p-5">
//                 <img src="/image/Attendance.png" alt="Attendance" />
//                 <p className="text-white font-bold gap-2 pt-2">STUDENT PROMOTION</p>
//             </div>
            
// <div className="flex flex-col md:flex-row gap-6 p-6 bg-gray-50 ">
    
//       <div className="flex">
//         <table className="w-full  rounded-lg">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               <th className="text-left px-4 py-2">Student Name</th>
//               <th className="">Current  Class </th>
//               <th className="px-4 py-2">Promoted To</th>
//             </tr>
//           </thead>
//           <tbody>
//             {students.map((name, index) => (
//               <tr key={index} className="border-b">
//                 <td className="px-4 py-2">{name}</td>
//                 <td className="text-center">
//                  <select name="" id="">
//                     <option value="">Class</option>
//                       <option value="">Class 1</option>
//                         <option value="">Class 2</option>
//                           <option value="">Class 3</option>
//                             <option value="">Class 4</option>
//                               <option value="">Class 5</option>
//                                 <option value="">Class 6</option>
//                                   <option value="">Class 7</option>
//                                     <option value="">Class 8</option>
//                                       <option value="">Class 9</option>

//                  </select>
//                 </td>
//                 <td className="text-center">
//                    <select name="" id="">
//                     <option value="">Class</option>
//                       <option value="">Class 2</option>
//                         <option value="">Class 3</option>
//                           <option value="">Class 4</option>  
//                            <option value="">Class 5</option>
//                             <option value="">Class 6 </option>
//                               <option value="">Class 7</option>
//                                 <option value="">Class 8</option>
//                                   <option value="">Class 9</option>
//                                     <option value="">Class 10</option>
//                  </select>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//         </div>
//      )
// }
// export default StudentPromotion;
import React, { useState } from "react";
const StudentPromotion=() =>
     {
  const [students, setStudents] = useState("");
  const [newClass, setNewClass] = useState("");
  const [newSection, setNewSection] = useState("");
  const [promotions, setPromotions] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ class: "", section: "" });

  // Add promotion (simulated)
  const promoteStudents = () => {
    const studentIds = students.split(",").map((id) => id.trim());
    const newPromotions = studentIds.map((id) => ({
      id: Date.now() + id,
      studentId: id,
      class: newClass,
      section: newSection,
    }));
    setPromotions([...promotions, ...newPromotions]);
    setStudents("");
    setNewClass("");
    setNewSection("");
  };

  // Update promotion (simulated)
  const updatePromotion = (id) => {
    setPromotions(
      promotions.map((promo) =>
        promo.id === id ? { ...promo, ...editData } : promo
      )
    );
    setEditId(null);
  };

  // Delete promotion (simulated)
  const deletePromotion = (id) => {
    setPromotions(promotions.filter((promo) => promo.id !== id));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">Student Promotion</h1>

      {/* Promote Multiple Students Form */}
      <div className="bg-white shadow-md rounded-xl p-4 mb-6">
        <h2 className="font-semibold text-lg mb-2">Promote Multiple Students</h2>
        <input
          type="text"
          placeholder="Student IDs (comma separated)"
          className="border p-2 rounded w-full mb-2"
          value={students}
          onChange={(e) => setStudents(e.target.value)}
        />
        <input
          type="text"
          placeholder="New Class"
          className="border p-2 rounded w-full mb-2"
          value={newClass}
          onChange={(e) => setNewClass(e.target.value)}
        />
        <input
          type="text"
          placeholder="New Section"
          className="border p-2 rounded w-full mb-2"
          value={newSection}
          onChange={(e) => setNewSection(e.target.value)}
        />
        <button
          onClick={promoteStudents}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Promote
        </button>
      </div>

      {/* Promotion List */}
      <div className="bg-white shadow-md rounded-xl p-4">
        <h2 className="font-semibold text-lg mb-4">All Promotions</h2>
        {promotions.length === 0 ? (
          <p className="text-gray-500">No promotions found</p>
        ) : (
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Student ID</th>
                <th className="border p-2">Class</th>
                <th className="border p-2">Section</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {promotions.map((promo) => (
                <tr key={promo.id}>
                  <td className="border p-2">{promo.studentId}</td>
                  <td className="border p-2">
                    {editId === promo.id ? (
                      <input
                        value={editData.class}
                        onChange={(e) =>
                          setEditData({ ...editData, class: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    ) : (
                      promo.class
                    )}
                  </td>
                  <td className="border p-2">
                    {editId === promo.id ? (
                      <input
                        value={editData.section}
                        onChange={(e) =>
                          setEditData({ ...editData, section: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    ) : (
                      promo.section
                    )}
                  </td>
                  <td className="border p-2 flex gap-2">
                    {editId === promo.id ? (
                      <button
                        onClick={() => updatePromotion(promo.id)}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditId(promo.id);
                          setEditData({
                            class: promo.class,
                            section: promo.section,
                          });
                        }}
                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      onClick={() => deletePromotion(promo.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
export default StudentPromotion;