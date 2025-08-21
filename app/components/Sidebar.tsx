import '../styles/sidebar.css';
import Header from './Header';
import Image from 'next/image';
import Logo from '../../public/CompanyLogo.svg';
import * as Icon from 'react-bootstrap-icons';
import SidebarCard from './SidebarCard';
import SidebarUserProfile from './SidebarUserProfile';
import Link from 'next/link';

const Sidebar = () => {

  const sidebarMenu = [
    {
      title: 'Dashboard',
      icon: 'ArrowRight',
      path: '/dashboard',
    },
    {
      title: 'Campign',
      icon: '',
      path: '/campign',
    },
    {
      title: 'Contacts',
      icon: '',
      path: '/contacts',
    },
    {
      title: 'Teams',
      icon: '',
      path: '/teams',
    },
    {
      title: 'Messages',
      icon: '',
      path: '/messages',
    },
    {
      title: 'Integrations',
      icon: '',
      path: '/integrations',
    },
  ];
  return (
    <div className="sidebar flex text-md ">
      <div className="sidebar-div py-3 px-5">
        <div className="logo">
            <Image src={Logo} alt=""></Image>
        </div>
        <div className="menu-items flex flex-col">
            <ul>
               {sidebarMenu.map((item,i) => {
                return(
                    <li key={i}  className="py-2 px-2 text-left">
 <Link href={item.path}>{item.title}</Link>
 </li> 
                )
               })} 
            </ul>


        </div>
        <div className="pinned-campigns mt-1">
          <p className="text-gray-500 text-xs">PINNED CAMPIGNS</p>
          <ul className='text-md pinned-campigns-list'>
            <li className="p-2 text-left">New invite with mess..</li>
            <li className="p-2 text-left">CEO invites greater Nol..</li>
            <li className="p-2 text-left">HR people list</li>
          </ul>
        </div>
        <SidebarCard />
        <SidebarUserProfile />
      </div>
      <Header />
    </div>
  );
};

export default Sidebar;
