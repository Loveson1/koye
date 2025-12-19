import { Link } from "react-router-dom";


const how = [
  {
    head: " Predict Your Exam",

    content:
      "Upload your handout, or Area of Concentration (AOC) and Past Questions for any course,and Koye will predict your exam questions, then teach you the solutions in the simplest way possible.",
  },
  {
    head: "Solve Any Assignment",

    content:
      "Tell Koye all about your project & assignment and Koye will provide a straightforward, step-by-step guide on how to structure, research, and solve the task according to academic best practices.",
  },
  {
    head: "Master Your Weaknesses",

    content:
      "No more wasting time trying to understand difficult concepts, Koye will simplify complex topics into plain English that makes sense. ",
  },
];

export default function How() {


return (
  <div>
    <main className=" container">
      <h1 className="text-center mb-[70px]">How it works:</h1>
      <div className="flex max-lg:flex-col gap-10">
        <div className="flex-1">
          <div className="flex gap-[60px] flex-col">
            {how.map((data =>
            <div key={data}>
              <h2 className="mb-4"><span className="bg-blue w-[4px] h-6 rounded-full inline-block mr-10 "></span> {data.head}</h2>
              <p>{data.content}</p>

            </div>

            ))}

          </div>
        <Link to="../premium"><button className="btn-purple btn my-[60px]">Get Premium</button></Link>  
        </div>
        <div className=" flex-1 lg:justify-items-end">
          <div className="rounded-[24px] bg-blue  ">
          <p className="lg:py-[300px] py-[100px] px-[100px] text-center ">Tutorial Video</p>
         </div> </div>
      </div>
    </main>
  </div>
);
}