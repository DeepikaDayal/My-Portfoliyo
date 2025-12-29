import { NavLink } from "react-router-dom"

export const Header = () =>{
    return(
       <header className="section-navbar">
        <section className="top-text">
         <div className="container">
            <div className="nav-brand">
                
                <h2>My Portfoliyo</h2>
                
            </div>
            <nav className="navbar">
            <ul>
                <li className="nav-item">
                    <NavLink to="/" style={({isActive}) =>{
                        return{
                            color: isActive ? "blue" : "red",
                        }
                    }} >
                    Home</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="about" style={({isActive}) =>{
                        return{
                            color: isActive ? "blue" : "red",
                        }
                    }}>
                        About</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="projects" style={({isActive}) =>{
                        return{
                            color : isActive ? "blue" : "red",
                        }
                    }}>
                        Projects</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="contact" style={({isActive}) =>{
                        return{
                            color : isActive ? "blue" : "red",
                        }
                    }}
                    >
                    
                        Contact</NavLink>
                </li>
            </ul>
            </nav>


         </div>
        </section>
       </header>
    )
}