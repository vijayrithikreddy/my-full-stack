import  { useContext} from 'react'
import './NavBar.css'
import { Link, useNavigate } from 'react-router-dom'
import { WishListContext } from '../contexts/WishListContext'
import { CartContext } from '../contexts/CartContext';
import { toast } from 'react-toastify';

interface NavBarProps {
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

function NavBar({isLoggedIn,setIsLoggedIn} : NavBarProps) {
  
  const {wishlist} = useContext(WishListContext);
  const {cart} = useContext(CartContext);
  const navigate = useNavigate();
  return (
    <>
    <div className='nav-container'>
    <div className='left'>
    <h1>10MinEats</h1>
    </div>
    <div className='right'>
      <Link to="/" style={{textDecoration : "none"}}>
    <h4>Home</h4>
    </Link>
    <Link to="/wishlist" style={{textDecoration : "none"}}>
    <h4>Whishlist  {wishlist.length}</h4>
    </Link>
    <Link to="/cart">
    <h4>Cart  {cart.length}</h4>
    </Link>
    {isLoggedIn || 
    <Link to="/register">
    <button>Register</button>
    </Link>
}
    {isLoggedIn? <Link to={"/"}>
    <button onClick={()=>{
      setIsLoggedIn(false);
      toast.success("Logged Out Successfully")
    }}>LogOut</button>
    </Link>
    :
    <Link to={"/login"}>
    <button>Login</button>
    </Link>
}
    </div>
    </div>
      
    </>
  )
}

export default NavBar
