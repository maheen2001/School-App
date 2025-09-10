const Attendance= () =>
{
    const students = [
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
    "Prajesh Shakya",
  ];
     return(
        <div>
            <div className="bg-blue-900  flex p-5">
                <img src="/image/Attendance.png" alt="Attendance" />
                <p className="text-white font-bold gap-2 pt-2">ATTENDANCE</p>
            </div>
            <div className="bg-blue-500 flex justify-between px-6 py-2">
                <div className=" flex gap-2">
                    <p className="text-white font-bold ml-6">Class:</p>
                    <p className="text-white">3A</p>
                <div className="flex gap-2">
                    <p className="text-white font-bold ml-12" >Date:</p>
                    <p className="text-white">4/8/2025</p>
                </div>
                </div>
            </div>
                 <div className="flex flex-col md:flex-row gap-6 p-6 bg-gray-50 min-h-screen">
    
      <div className="flex">
        <table className="w-full  rounded-lg">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="text-left px-4 py-2">Student Name</th>
              <th className="px-4 py-2">Present</th>
              <th className="px-4 py-2">Absent</th>
            </tr>
          </thead>
          <tbody>
            {students.map((name, index) => (
              <tr key={index} className="border-b">
                <td className="px-4 py-2">{name}</td>
                <td className="text-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600" />
                </td>
                <td className="text-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
        </div>
     )
}
export default Attendance;