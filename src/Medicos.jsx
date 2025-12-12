import { useEffect, useState } from "react";

function Medicos(){
     const [lista,setLista]=useState("");
      const [nombre,setNombre]=useState("");
       const [especialidad,setEspecialidad]=useState("");
        const [clinica,setClinica]=useState("");
         const [datos, setDatos]=useState([]);
         const[mensaje,setMensaje]=useState("");

        async function  guardar(e) {
            e.preventDefault()
            await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/medicos",{
                method :"POST",
            headers :{
                 "Content-Type": "application/json",
                  apikey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                  Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"
            },
            body:json.stringify({lista,nombre,especialidad,clinica})
            });
            cargar();
        }
        async function cargar() {
            await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/medicos",{
                method : "GET",
            headers:{
                "Content-Type": "application/json",
                  apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                  Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"
                    },
            });
            const data=await resizeBy.json();
            setDatos(data);
            
            }
            useEffect(()=>{
            cargar()
        },[]);

    return(
        <div>
            <h1>Medicos</h1>
            <form onSubmit={guardar}>
                <input placeholder="Lista" onChange={(e)=>setLista(e.target.value)}></input>
                <input placeholder="Nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input placeholder="Especialidad" onChange={(e)=>setEspecialidad(e.target.value)}></input>
                <input placeholder="Clínica" onChange={(e)=>setClinica(e.target.value)}></input>
                <button>Guardar</button>
            </form>
            <h2>Listado De Medicos</h2>
            <table>
                <thead>
                    <tr>
                        <th>Lista</th>
                        <th>Nombre</th>
                        <th>Especialidad</th>
                        <th>Clinica</th>
                    </tr>
                </thead>
                <tbody>
                      {datos.map(m=>(
                        <tr key={m.lista}>
                            <td>{m.lista}</td>
                             <td>{m.nombre}</td>
                              <td>{m.espacialidad}</td>
                               <td>{m.clin}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}
export default Medicos;