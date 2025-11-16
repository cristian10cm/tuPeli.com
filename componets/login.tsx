import { IoMdCloseCircleOutline } from "react-icons/io";
type props = {
  open : boolean,
  onClose:()=>void
}
const Login = ({open,onClose}:props) => {
  return (
   open &&
    <div className='login'>
        <div className='login-container'>
            <IoMdCloseCircleOutline onClick={onClose} className="login-close"></IoMdCloseCircleOutline>
            <img src="/pika.png" alt="" />
            <form action="login-container-form">
                    <h1>Iniciar sesion</h1>
                    <input type="email" placeholder="Ingresa el correo electronico"/>
                    <input type="password" placeholder="*****************" />
                    <button>
                      Ingresar
                    </button>
            </form>
        </div>
    </div> 
  )
}

export default Login
