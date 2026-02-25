import johana from '../assets/johana.jpg'

function Saludo (){
    return(
        <div className='min-h-screen w-full flex flex-col items-center justify-center bg-amber-600 text-amber-500 p-6'>
            <img src={johana} alt="johana" className='w-40 h-40 rounded-full object-cover mb-4' />
            <h2 className='text-2xl font-bold'>Johana Palacio</h2>
            <p>Estoy aprendiendo a crear componentes en react vite</p>


        </div>
    );
}
export default Saludo;