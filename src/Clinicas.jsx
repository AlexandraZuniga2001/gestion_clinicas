import { useEffect, useState } from "react";

function Clinicas(){
    const [lista,setLista]=useState("");
    const [nombre,setNombre]=useState("");
    const [ciudad,setCiudad]=useState("");
    const [datos, setDatos] = useState([]);
    const[mensaje,setMensaje]=useState("");

    async function guardar(e){
        e.preventDefault()
        await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas",{
            method :"POST",
            
            headers :{
                "content-type":"application/json",
                apikey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                Autorizacion:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"
            },
            body:json.stringify({lista,nombre,ciudad})
        });
        setMensaje("clinica Guardada");
        setTimeout(()=>setMensaje(""),3000);
      
        cargar();
    }

    async function cargar() {
        await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas",{
            method :"GET",
            headers :{
                "content-type":"application/json",
                 apikey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                 Autorizacion: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"


            },
        })  
        const data =await resizeBy.json();
        setDatos(data);
    }
    useEffect(()=>{
        cargar()
    },[])


    return(
        <div>
            <h1>Clinicas</h1>
            <form onSubmit={guardar}>
               
                <input placeholder="Lista" onChange={(e)=>setLista(e.target.value)}></input>
            <input placeholder="Nombre" onChange={(e)=>setNombre(e.target.value)}></input>
            <input  placeholder="Ciudad" onChange={(e)=>setCiudad(e.target.value)}></input>
            <button>Guardar</button>
            </form>
            <h2>Listado</h2>
            <table>
                <thead>
                    <tr>
                        <th>Lista</th>
                        <th>Nombre</th>
                        <th>Ciudad</th>
                       
                    </tr>
                </thead>
                <tbody>
                    {datos.map(c=>(
                        <tr key={c.lista}>
                            <td>{c.lista}</td>
                            <td>{c.nombre}</td>
                            <td>{c.ciudad}</td>
                            <td>{c.datos}</td>
                        </tr>
                        
                    ))}

                </tbody>
            </table>

        </div>
    )
}
export default Clinicas;