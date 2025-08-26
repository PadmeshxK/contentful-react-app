import { createClient } from "contentful";
import { useState,useEffect } from "react";

const client = createClient({
  space: "dyneo4urbo97",
  accessToken: import.meta.env.VITE_ACCESS_TOKEN ,
});

const useFetchProject = ()=>{
    const [isLoading,setIsLoading] = useState(true);
    const [projects,setProjects] = useState([])

    const parseData = (response) => {
      const data = [];
      for (const item of response.items) {
        const cur_obj = {};
        cur_obj.title = item.fields.title;
        cur_obj.url = item.fields.url;
        cur_obj.id = item.sys.id;
        cur_obj.image = item.fields.image.fields.file.url;
        data.push(cur_obj);
      }
      return data;
    };

    const getData = async () => {
      try {
        const response = await client.getEntries({ content_type: "projects" });
        const data = parseData(response);
        setProjects(data);
      } catch (error) {
        console.log(error);
      }
         setIsLoading(false);
    };

    useEffect(()=>{
        getData();
    },[])

    return {isLoading,projects}
}

export default useFetchProject;