import Column from "./Column";



const Appclient = () => {
  return (
    <div className="flex justify-between md:mx-20 p-10 bg-gray-900 h-screen">
        <Column state="Planning"/>
        <Column state="OnGoing"/>
        <Column state="Done"/>
    </div>
  )
}

export default Appclient;
