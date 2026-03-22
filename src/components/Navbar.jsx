import '../App.css'
import spacify from '/spacify.png'
import { Link } from 'react-router-dom'

function Navbar (){
      return (
        <>
        <div>
          <nav className='nav'>

<Link to="/" className='nav-link'>
  <img className="logo" src={spacify} alt="Logo" />
</Link>

            < Link to='/mars' className='nav-link'>Mars</Link>
            < Link to='/apod' className='nav-link'>APOD</Link>
            < Link to='/planet' className='nav-link'>Planet</Link>
          </nav>
        </div>
         
        </>
      )
    
}

export default Navbar