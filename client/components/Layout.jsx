/** layout.jsx - Emily Kotsis-Wilder - 301505192 - 220925 **/

import React from 'react';
import { Link } from 'react-router-dom';

export default function Layout() {
return (
 <>
<img src="/mylogo.png" alt="EKW Logo" style={{ width: 100, height: 100 }} />
 <h1>My Portfolio</h1>
 <nav>
 <Link to="/">Home</Link> | <Link to="/about">About</Link> |
 <Link to="/services">Services</Link>| <Link
 to="/project">Project</Link>| <Link to="/contact">Contact</Link>
 </nav>
 <br/>
 <hr />


 </>
 );
 }