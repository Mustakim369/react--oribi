import React from 'react'
import Container from '../common/Container'
import logo from '../../assets/Images/logo.png'
import image from "../ui/Image"
import { Link, useLocation } from 'react-router'
import { menuData } from '../../dummyData/menuData'

const Navbar = () => {
  const location = useLocation()

  return (
    <Header>
      <Container>
        <div className='bg-red-500'>Navbar</div>
        <Image src={logo} />
        <ul>
         
            {menuData.map((item, index) => (
               <li key={index}>
              <Link to={item.url}>
                {item.label}
              </Link>
          </li>
            ))

            }
           
          
        </ul>
      </Container>
    </Header>
    
  )
}

export default Navbar