import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {registerUser} from "../services/authService";

function Register(){
    const navigate = userNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>){
        setForm({
            ...form,
            [e.target.name]:e.target.value,
        });
    }

    async function handleSubmit(e: ReactFormEvent){
        e.preventDefault();

        setError("");
        setSuccess("");

        if (Object.values(form).some((value) => !value.trim())){
            setError("Completa todos los campos.");
            return;
        }

        setLoading(true);

        try{
            await registerUser(form);
            setSuccess("Registro exitoso.");

            setTimeout(() => navigate("/login"), 1500);
        } catch(err: any){
            setError(
                err.response?.data?.detail ||
                "No fue posible registrarse."
            );
        } finally{
            setLoading(false);
        }
    }

    return(
        <main className = "auth-container">
            <section className = "auth-card">
                <h1>AulaSoporte</h1>
                <h2>Crear cuenta</h2>

                <form onSubmit={handleSubmit}>
                    <label>Nombre</label>
                    <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    />

                    <label>Email</label>
                    <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    />

                    <label>Contraseña</label>
                    <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    />

                    <button type ="submit" disabled={loading}>
                        {loading ? "Registrando": "Registrarse"}
                    </button>
                </form>

                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}

                <p>
                    ¿Ya tienes cuenta?{""}
                    <a href="login">Inicia sesión</a>
                </p>
            </section>
        </main>
    );
} 
export default Register;