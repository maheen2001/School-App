import { Link } from "react-router-dom";
const Welcome =() =>
{
    return(
     <div className="min-h-screen bg-white flex flex-col items-center">
      {/* --------- Green Header Arc --------- */}
      <div className="relative w-full h-64 overflow-hidden">
        <div className="absolute -top-40 w-full h-96 bg-green-400 rounded-b-full"></div>

        {/* Logo at bottom center */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-white p-4 rounded-full border-4 border-green-500">
            <img src="/image/bx-happy.svg.png" alt="Logo" className="w-20 h-20" />
          </div>
        </div>
        </div>
        <div className="bg-blue-600 rounded-md p-2">
            <h2 className="text-white text-left font-medium ">Welcome Message</h2>
            <h3 className="text-sm text-white text-left">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate iusto, 
                ab quos nisi praesentium, itaque reprehenderit mollitia ex facere nihil, nostrum minima!</h3>
        </div>
        <div>
            <div className="grid grid-cols-3 gap-12 pt-12">
                <Link to='/attendance'><img src="/image/Guest-1.png" alt="Attendance" /></Link>
                <Link to='/homework'><img src="/image/Guest-2.png" alt="Homework" /></Link>
                <Link to='/result'> <img src="/image/Guest-3.png" alt="Result" /></Link>
            </div>
            <div className="grid grid-cols-3 gap-12 pt-10">
              <Link to='/examroutine'><img src="/image/Guest-4.png" alt="ExamRoutine" /></Link>  
              <Link to='/solution'><img src="/image/Guest-5.png" alt="Solution" /></Link> 
              <Link to='/notice'><img src="/image/Guest-6.png" alt="Notice&Events" /></Link> 
            </div>
            <div className="pt-10 grid grid-cols-3 gap-12 ">
                <Link to='/addaccount'><img src="/image/Guest.png" alt="Add Account" /></Link> 
                <Link to='/quiz'><img src="/image/Quiz.png" alt="Quiz" /></Link>
                <Link to='/studentpromotion'><img src="/image/promotion.png" alt="Student Promotion" /></Link>
            </div>
        </div>
    </div>
    )
}
export default Welcome;