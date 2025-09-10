const Homework =() =>
{
     return (
        <div>
            {/* TOP BAR */}
            <div className="flex bg-blue-800 p-2 ml-4">
                <img src="/image/Homework.png" alt="Homework" />
                <p className="font-bold text-white gap-2 pt-2">HOMEWORK</p>
            </div>
            <div className="text-left p-10">
                <p className="text-sm font-medium">The Standard Lorem Passage</p>
                <p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, ipsa. 
                    Architecto expedita, accusantium alias amet, 
                    pariatur dolorem sapiente praesentium quae sit veniam 
                    </p>
            </div>
            <div className="text-left pt-10 ml-10"><h1 className="text-blue-800 font-bold ">SUBJECT</h1></div>
            <div className="text-left pt-10 ml-10 ">
                <p>Add Homework</p>
                <textarea className="border-blue-500 border-2 outline-none w-full rounded"></textarea>
            </div>
            <div className="pt-10">
                <button className="bg-blue-600 text-white w-80 rounded-2xl py-3 px-4  ">Submit</button>
            </div>
            <div className="pt-10"><p className="text-blue-700">File is Uploaded Successfully</p></div>
            <div className="pt-10">
                <footer className="bg-blue-800 flex justify-between items-baseline px-6 py-4">
                <h1 className="text-white font-bold">SUBJECT</h1>
                <h1 className="text-white font-bold">SUBJECT</h1>
                </footer>
            </div>
        </div>
     )
}
export default Homework;