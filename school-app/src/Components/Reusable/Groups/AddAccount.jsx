const AddAccount =() =>
{
    return(
        <div className="min-h-screen bg-white flex flex-col items-center">
      {/* --------- Green Header Arc --------- */}
      <div className="relative w-full h-64 overflow-hidden">
        <div className="absolute -top-40 w-full h-96 bg-green-400 rounded-b-full"></div>

        {/* Logo at bottom center */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-white p-4 rounded-full border-4 border-green-500">
            <img src="/image/Union.png" alt="Logo" className="w-20 h-18" />
            <p className="text-green-500 text-sm">Add Photo</p>
          </div>
        </div>
        </div>
        <div>
        <form  className="space-y-6">          
        <div className="text-left">
          <label className="text-sm ">Full Name</label>
          <input
            type="text"
            placeholder="Enter Something..."
            className="w-full border border-blue-400 rounded px-3 py-2 outline-none text-blue-500"
          />
        </div>
        <div className="text-left">
          <label className="text-sm ">Email</label>
          <input
            type="text"
            placeholder="Enter Something..."
            className="w-full border border-blue-400 rounded px-3 py-2 outline-none text-blue-500"
          />
        </div>
        <div className="text-left">
          <label className="text-sm ">Class</label>
          <input
            type="text"
            placeholder="Enter Something..."
            className="w-full border border-blue-400 rounded px-3 py-2 outline-none text-blue-500"
          />
        </div>
        <div className="text-left">
          <label className="text-sm ">Section</label>
          <input
            type="text"
            placeholder="Enter Something..."
            className="w-full border border-blue-400 rounded px-3 py-2 outline-none text-blue-500"
          />
        </div>
        <div className="text-left">
          <label className="text-sm ">RollNo</label>
          <input
            type="text"
            placeholder="Enter Something..."
            className="w-full border border-blue-400 rounded px-3 py-2 outline-none text-blue-500"
          />
        </div>


          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg "
            >
              Add Contact
            </button>
          </div>
        </form>
        </div>
        </div>
    )
}
export default AddAccount;
