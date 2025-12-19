


export default function Contact() {
  return (
    <div>
 
      <div className="container mb-56 mt-20 sm:mt-[160px]">
      <h1 className="text-center">Contact Us:</h1>
      <p className="text-[#9892A3] text-center mt-[30px] mb-[60px] sm:mb-[150px]">To contact the management directly, kindly email 
        <a href="mailto:debajo@koye.ng" className="underline text-[#9892A3] text-[16px] sm:text-[20px]"> debajo@koye.ng</a> </p>

        <form action="" className="max-w-[1000px] mx-auto">
            <div className="flex flex-col gap-[40px] sm:gap-20 justify-center w-full">
                <div className="flex max-sm:flex-col gap-[40px] sm:gap-[150px]">
                <div className="w-full">
            <label htmlFor="firstname" className="text-gray flex flex-col gap-y-3">
               First  Name
                <input type="text" required className="border-bottom bg-transparent focus:outline-none bg-gradient-to-r from-purple to-blue bg-bottom bg-[length:100%_2px] bg-no-repeat "/>
            </label></div>
            <div className="w-full">
            <label htmlFor="lastname" className="text-gray flex flex-col gap-y-3">
               Last  Name
                <input type="text" required className="border-bottom bg-transparent focus:outline-none bg-gradient-to-r from-purple to-blue bg-bottom bg-[length:100%_2px] bg-no-repeat "/>
            </label></div></div>
            <div className="flex max-sm:flex-col gap-[40px] sm:gap-[150px]">
            <div className="w-full">
            <label htmlFor="phone" className="text-gray flex flex-col gap-y-3">
               Phone  number
                <input type="phone" required className="border-bottom bg-transparent focus:outline-none bg-gradient-to-r from-purple to-blue bg-bottom bg-[length:100%_2px] bg-no-repeat "/>
            </label></div>
            <div className="w-full">
            <label htmlFor="email" className="text-gray flex flex-col gap-y-3">
               Email  
                <input type="email" required className="border-bottom bg-transparent focus:outline-none bg-gradient-to-r from-purple to-blue bg-bottom bg-[length:100%_2px] bg-no-repeat "/>
            </label></div></div>
            <div>
            <div className="w-full">
            <label htmlFor="message" className="text-gray flex flex-col gap-y-3">
               Message  
                <input type="text" required className="border-bottom bg-transparent focus:outline-none bg-gradient-to-r from-purple to-blue bg-bottom bg-[length:100%_2px] bg-no-repeat "/>
            </label></div>
            </div>
           </div>
           <button className="btn-purple btn mt-[80px] lg:mt-[100px] flex max-sm:w-full max-sm:block sm:justify-self-end">Submit</button>
        </form>

      

        </div>
      
    </div> 
  );
}
