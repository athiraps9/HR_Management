import react from 'react';
import {NavLink,useNavigate} from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse,faUser,faBuilding,faCalendarCheck,faMoneyBill,faFileInvoice,faCog } from '@fortawesome/free-solid-svg-icons';
import {useState} from 'react';

const navItems = [
    {
        section: 'Dashboard',
        links: [
            {to: '/dashboard', icon:<FontAwesomeIcon icon={faHouse} />,label: 'Home'},
            {to: '/employees', icon:<FontAwesomeIcon icon={faUser} />,label: 'Employees'},
            {to: '/departments', icon:<FontAwesomeIcon icon={faBuilding} />,label: 'Departments'},
            {to: '/attendance', icon:<FontAwesomeIcon icon={faCalendarCheck} />,label: 'Attendance'},
    
        ]
    },
    {
        section: 'Payroll',
        links: [
            {to: '/payroll', icon:<FontAwesomeIcon icon={faMoneyBill} />,label: 'Payroll'},
            {to: '/payslips', icon:<FontAwesomeIcon icon={faFileInvoice} />,label: 'PaySlips'},

        ]
    },
    {
        section: 'Settings',
        links: [
            {to: '/profile', icon:<FontAwesomeIcon icon={faUser} />,label: 'Profile'},
            {to: '/account', icon:<FontAwesomeIcon icon={faCog} />,label: 'Account Settings'},
        ]
    }

]

const Sidebar = () => {
    const navigate = useNavigate();

    return (
        <aside>

        <div>

            <h4>HR Management</h4>




            {navItems.map((item,index)=>(
                <div key={index}>
                    <h5>{item.section}</h5>
                    <ul>
                        {item.links.map((link,linkIndex)=>(
                            <li key={linkIndex}>
                                <NavLink to={link.to}>
                                    {link.icon} {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            ))} 
        </div>
     </aside>

    )
}










export default Sidebar;

