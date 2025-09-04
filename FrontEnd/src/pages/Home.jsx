import { useEffect, useState } from "react";
import axios from "../../config/axios.js"
import Header from "../components/Header.jsx";
import { UserProjectsInfo } from "../components/UserProjectsInfo.jsx";
import { UserProjects } from "../components/UserProjects.jsx";
const Home = () => {


  const [projects, setProjects] = useState([])
  const [noProject, setNoProject] = useState(false)
  const [isOpen, setOpen] = useState(false)

  const [newProject, setNew] = useState({ name: "", description: "", technologies: "" })

  const fetch = async () => {
      try {
        const res = await axios.get("/project/all")

        if (res.data.data == "No Projects") {
          setProjects([])
          setNoProject(true)
        }
        else {
          setProjects(res?.data?.data)
          setNoProject(false)

        }
      }
      catch (e) {
        console.log(e);
      }
    }


  const handleOk = async () => {
    setOpen(false)
    try {
      const res = await axios.post("/project/create", newProject, { withCredentials: true })
      console.log(res.data);

      fetch()

    } catch (error) {

      console.log(error);


    }

  }

  useEffect(() => {

    
    fetch()
  }, [])


  return (
    <>

      <div>
        <Header />
      </div>

      <div className="bg-[#111827]  text-white !p-17 h-[calc(100vh-95px)]">

        <UserProjectsInfo len={projects.length} col={projects.users ? projects.users.length : 10} />

        <UserProjects isOpen={isOpen} projects={projects} setOpen={setOpen} noProject={noProject} newProject={newProject} setNew={setNew} handleOk={handleOk} />

      </div>


    </>
  )

}

export default Home