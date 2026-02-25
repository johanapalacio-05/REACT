import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

function Contacto() {
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        asunto: "",
        mensaje: ""
    });
    const [enviado, setEnviado] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        setEnviado(true);
        setTimeout(() => setEnviado(false), 3000);
        setFormData({ nombre: "", email: "", asunto: "", mensaje: "" });
    };

    return (
        <section id="contacto" className="scroll-mt-20 py-16 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">Contáctanos</h2>
                    <p className="text-gray-500 text-lg max-w-xl mx-auto">
                        ¿Tienes alguna pregunta? Estamos aquí para ayudarte.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                    <div className="flex flex-col gap-6">
                        <div className="bg-white rounded-2xl p-6 shadow-md flex items-start gap-4">
                            <div className="bg-linear-to-r from-blue-500 to-purple-600 p-3 rounded-xl">
                                <Mail className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 text-lg">Email</h3>
                                <p className="text-gray-500">johanapalacio@techstorepro.com</p>
                                <p className="text-gray-500">ventas@techstorepro.com</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-md flex items-start gap-4">
                            <div className="bg-linear-to-r from-blue-500 to-purple-600 p-3 rounded-xl">
                                <Phone className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 text-lg">Teléfono</h3>
                                <p className="text-gray-500">+57 300 123 4567</p>
                                <p className="text-gray-500">+57 1 234 5678</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-md flex items-start gap-4">
                            <div className="bg-linear-to-r from-blue-500 to-purple-600 p-3 rounded-xl">
                                <MapPin className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 text-lg">Dirección</h3>
                                <p className="text-gray-500">Calle 123 #45-67</p>
                                <p className="text-gray-500">Bogotá, Colombia</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-md flex items-start gap-4">
                            <div className="bg-linear-to-r from-blue-500 to-purple-600 p-3 rounded-xl">
                                <Clock className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 text-lg">Horario</h3>
                                <p className="text-gray-500">Lunes - Viernes: 8am - 6pm</p>
                                <p className="text-gray-500">Sábado: 9am - 2pm</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6">Envíanos un mensaje</h3>

                        {enviado && (
                            <div className="bg-green-100 text-green-700 px-4 py-3 rounded-lg mb-6 font-medium">
                                ✅ Mensaje enviado correctamente
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    required
                                    placeholder="Tu nombre completo"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="tu@email.com"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                                <input
                                    type="text"
                                    name="asunto"
                                    value={formData.asunto}
                                    onChange={handleChange}
                                    required
                                    placeholder="¿En qué podemos ayudarte?"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                                <textarea
                                    name="mensaje"
                                    value={formData.mensaje}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="Escribe tu mensaje aquí..."
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2"
                            >
                                <Send className="w-5 h-5" />
                                Enviar mensaje
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contacto;