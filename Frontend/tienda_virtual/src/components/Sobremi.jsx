import johana from '../assets/johana.jpg'

function Sobremi (){
    return (
        <div className=" w-100 bg-pink-300 items-center justify center p-6 mx-auto mt-50">
            <h1 className="text-6xl text-black text-center font-bold ">Sobre mi</h1>
             <img src={johana} alt="johana" className='w-40 h-40 rounded-full object-cover mb-4 min-w-48 mx-auto mt-15' />
            <h2 className="text-2xl font-bold text-center mt-8 ">👸🏼Johana palacio</h2>
            <p className='mt-5 text-center'>Soy johana palacio aprendiz del sena y estudio analisis y desarrollo de software, tengo 19 años vivo en garzon huila me gusta aprender cosas nuevas y en este momento me encuentro aprendiendo react vite</p>
            <h2 className='text-2xl font-bold text-center mt-15'>⭐️Hobbies</h2>
            <p className='mt-5 text-center'> *Me gusta jugar futbol, Escuchar musica, Ver peliculas
            </p>
        </div>
        
    );
}
export default Sobremi; 
