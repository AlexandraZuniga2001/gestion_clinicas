import { useEffect, useState } from "react";

function Pacientes(){
    const [lista,setListas]=useState("");
    const [nombre,setNombres]=useState("");
    const [telefono,setTelefono]=useState("");
    const [idclinica,setIdclinica]=useState("");
    const [datos,setDatos]=useState([]);
    async function guardar(e) {
         e.preventDefault();
         await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/pacientes",{
            method : "POST",
            headers :{
                "content-type":"application/json",
                apikey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"

            },
            body:json.stringify({lista,nombre,telefono,idclinica})
         });
         cargar();
         
         async function cargar() {
            await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/pacientes",{
                method :"GET",
                headers:{
                    "content-type":"application/json",
                    apikey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                     Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"  
                }
            })
            const data=await resizeBy.json();
            setDatos(data);
            
         }
          useEffect(()=>{
            cargar()
         },[])
     
        
        
    }
    return(
        <div>
            <h1>Pacientes</h1>
            <form onSubmit={guardar}>
                <input placeholder="Lista" onChange={(e)=>setLista(e.target.value)}></input>
                <input  placeholder="Nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input placeholder="Teléfono" onChange={(e)=>setTelefono(e.target.value)}></input>
                <input placeholder="ID Clínica" onChange={(e)=>setIdclinica(e.target.value)} ></input>
                <button>Guardar</button>
            </form>
            <h2>Lista Pacientes</h2>
            <table>
                <thead>
                    <tr>
                        <th>Lista</th>
                        <th>Nombre</th>
                        <th>Telefono</th>
                        <th>Id Clinica</th>
                    </tr>
                </thead>
                <tbody>
                    {datos.map((p)=>(
                        <tr key={p.lista}>
                            <td>{p.lista}</td>
                            <td>{p.nombre}</td>
                            <td>{p.telefono}</td>
                            <td>{p.idclinica}</td>

                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}
export default Pacientes;