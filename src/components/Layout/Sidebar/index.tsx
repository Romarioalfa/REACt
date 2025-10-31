import React from "react" ;

import './sidebar.module.css'


const Sidebar = ( ) => {
    return(
        <aside className="sidebar ">
            <nav>
              <ul>
                 <li><a href="home">Home</a></li>
                 <li><a href="clientes">Clientes</a></li>
                  <li><a href="usuarios">usuarios</a></li>
             </ul>
            </nav>

        </aside>
    )
}
export default Sidebar