import { Folder } from "lucide-react"



export const UserProjectsInfo = ({ len ,col}) => {
    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 items-center gap-10">

                <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

                    <div>
                        <h1 className="text-3xl font-bold">Total Projects </h1><br />
                        <h1 className="text-3xl">{len}</h1>
                    </div>

                    <div className="!p-6 bg-blue-900  rounded-2xl">
                        <Folder className="text-blue-600" />
                    </div>
                </div> 

                <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

                    <div>
                        <h1 className="text-3xl font-bold">Active Projects </h1><br />
                        <h1 className="text-3xl">{len}</h1>
                    </div>
                    <div className="!p-6 bg-blue-900  rounded-2xl">
                        <Folder className="text-blue-600" />
                    </div>
                </div>
                {/* need to do it afterwards */}

                <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

                    <div>
                        <h1 className="text-3xl font-bold">Collaborations </h1><br />
                        <h1 className="text-3xl">{col}</h1>
                    </div>
                    <div className="!p-6 bg-blue-900  rounded-2xl">
                        <Folder className="text-blue-600" />
                    </div>
                </div>

                <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

                    <div>
                        <h1 className="text-3xl font-bold">This Week </h1><br />
                        <h1 className="text-3xl">24hr</h1>
                    </div>
                    <div className="!p-6 bg-blue-900  rounded-2xl">
                        <Folder className="text-blue-600" />
                    </div>
                </div>


            </div>
        </>
    )
}
