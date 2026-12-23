import Column from "./Column";



const Appclient = () => {
  return (
    <div className="flex flex-wrap gap-4 md:gap-0 md:flex-nowrap justify-between md:mx-20 p-10 bg-gray-900 h-screen">
        <Column state="New"/>
        <Column state="On"/>
        <Column state="Done"/>
    </div>
  )
}

export default Appclient;
