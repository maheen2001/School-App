import { Link } from "react-router-dom";
const Page1 = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center">
      {/* --------- Green Header Arc --------- */}
      <div className="relative w-full h-64 overflow-hidden">
        <div className="absolute -top-40 w-full h-96 bg-green-400 rounded-b-full"></div>

        {/* Logo at bottom center */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-white p-4 rounded-full border-4 border-green-500">
            <img src="/image/Rectangle.png" alt="Logo" className="w-20 h-20" />
          </div>
        </div>
      </div>

      {/* --------- Option Text --------- */}
      <div className="text-center mt-16">
        <p className="text-blue-700 font-semibold text-lg">Choose your option</p>
      </div>

      {/* --------- Cards Section --------- */}
      <div className="mt-8 w-full px-6 max-w-md">
        {/* Row 1: Student & Teacher Side by Side */}
        <div className="flex justify-between gap-4 mb-6">
          {/* Student Block */}
          <div className="flex flex-col items-center flex-1">
            <div className="bg-blue-700 p-4 rounded-xl flex justify-center">
             <Link to='/login'><img
                src="/image/Student Male.png"
                alt="Student"
                className="w-24 h-24 object-contain"
              /></Link> 
            </div>
            <p className="text-black mt-2 text-sm font-medium">Student</p>
          </div>

          {/* Teacher Block */}
          <div className="flex flex-col items-center flex-1">
            <div className="bg-blue-700 p-4 rounded-xl flex justify-center">
              <Link to='/login'><img
                src="/image/Tuition.png"
                alt="Teacher"
                className="w-24 h-24 object-contain"
              /></Link>
            </div>
            <p className="text-black mt-2 text-sm font-medium">Teacher</p>
          </div>
        </div>

        {/* Row 2: Guest Centered */}
        <div className="flex flex-col items-center">
          <div className="bg-blue-700 p-4 rounded-xl flex justify-center">
           <Link to='/login'><img
              src="/image/Person.png"
              alt="Guest"
              className="w-24 h-24 object-contain"
            /></Link> 
          </div>
          <p className="text-black mt-2 text-sm font-medium">Guest</p>
        </div>
      </div>
    </div>
  );
};

export default Page1;


