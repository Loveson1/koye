const datas = [
  {
    head: "Student-to-Lecturer Ratio: ",
    content: "29:1 – 32:1",
    subhead: "Average across Nigerian universities",
  },
  {
    head: "Carryover Rate:  ",
    content: "35% – 50%",
    subhead: "Students retaking courses annually",
  },
  {
    head: "Dropout Rate:",
    content: "28% – 36%",
    subhead: "Students leaving before graduation",
  },
];

export default function Approach() {
  return (
    <div className="">
      <div className="container mb-56 mt-20 sm:mt-[160px]">
        <h1 className="text-center">Our Approach:</h1>
        <h2 className="text-center sm:text-[36px] text-[24px] font-medium mt-[20px] mb-[30px]">
          Rethinking Education From First Principles
        </h2>
        <p className="text-blue mb-[30px] sm:mb-[60px]">21/11/2025 - David Debajo - CEO</p>
        <div className="">
          <p className="leading-[2] text-[20px] sm:text-[32px]">
            The lecture hall of my first year of university had 600 students. I
            thought that was the peak of a broken system, until I met a student
            from a class of 5,000. His lecture hall had no air conditioning.
            Students fainted. Daily.
          </p>
          <p className="leading-[2] text-[20px] sm:text-[32px]">
            This isn’t an exception; it’s the norm. Our education system was
            designed for the industrial age, built to process masses of students
            uniformly. It was never intended to ensure every single individual
            actually learns.
          </p>
        </div>
        <h2 className="mb-[10px] mt-[30px] ">The Cost of a Factory-Model Education</h2>
        <p className="text-[20px] sm:text-[32px]">The data reveals the brutal cost of this approach:</p>
        <div className="flex gap-6 sm:gap-[100px] max-sm:flex-col my-[50px]">
          {datas.map((data) => (
            <div key={data} className="p-[50px] rounded-[24px] bg-purple200 space-y-5 text-center">
              <p className="text-[18px] sm:text-[28px]">{data.head}</p>
              <p className="text-[32px] sm:text-[45px] font-bold">
                {data.content}
              </p>
              <p className="text-[16px]">{data.subhead}</p>
            </div>
          ))}
        </div>
        <p className="text-blue mb-[48px]">
          Data sources: <br />
          NUC 2019 Digest, University factsheets, BUK, ABU, ResearchGate.
        </p>
        <h2 className="sm:mb-[60px] mb-[30px]">Our Mission: A Personal Tutor for Every Student.</h2>
        <p className="leading-[2] text-[20px] sm:text-[32px]">
          Koye was born from the pain of those statistics. Our mission is to
          solve this crisis by giving every student the one resource they lack:
          personalized, adaptive attention. <br />
          We utilize AI to develop a tool that actively adapts to each student's
          specific knowledge gaps, grounding its teaching in their uploaded
          local handouts and past questions (among other resources), instantly
          mitigating the effects of inadequate infrastructure."We provide the
          individualized support that the mass system simply cannot. <br />
          <br />
          To achieve this, we had to move past old teaching philosophies and
          engineer a new model designed for success in this demanding
          environment. Utilizing a novel pedagogical model, I call Outcome
          Driven Constructivism, our system is built to ensure every student can
          actively construct deep, lasting understanding.
          <br />
          <br />
          Our AI architects a Responsive Learning Ecosystem for each student, a
          dynamic environment that continuously listens, understands their
          unique learning profile, and responds with the exact right support at
          the exact right time. It’s the science of how learning actually works,
          engineered for scale.
        </p>
        <p className="text-[#9892A3] mt-[20px]">
          Data sources:
          <br />
<span className="underline">nuc.edu.ng</span> | <span className="underline">buk.edu.ng</span>  |  <span className="underline">abu.edu.ng</span> |  <span className="underline">researchgate.net </span>| <span className="underline">education.stateuniversity.com</span>
        </p>
      </div>
    </div>
  );
}
