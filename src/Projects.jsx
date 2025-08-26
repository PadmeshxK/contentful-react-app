import useFetchProject from "./fetchProjects"

const Projects = () => {
    const {isLoading,projects} = useFetchProject();
    
    if(isLoading){
        return <section className="project-section">

            <div className="loading">Loading...</div>
        </section> 
    }

    const openProject = (url)=>{
        window.open(url,"_blank")
    }
  return (
    <section className="project-section">
        <div className="project-container">
            <h2>Projects</h2>
            <div className="title-line"></div>
            <div className="card-grid">
                {projects.map((project)=>{
                    const {id,title,url,image} = project;
                    return(
                        <div className="card" key={id} onClick={()=>openProject(url)}>
                            <img src={image} alt={title} />
                            <p>{title}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    </section>
  )
}
export default Projects