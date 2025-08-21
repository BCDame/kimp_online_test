import Image from "next/image";
import Avatar from '../../public/Avatar.svg';
import { ArrowRight } from 'react-bootstrap-icons';


const SidebarUserProfile = () =>{
    return(
        <div className="flex flex-row gap-1 align-center ">
            <Image src={Avatar} alt="" ></Image>
            <div className="card-content">
<h3 className="text-sm">Nikolas Hood</h3>
            <span className="text-xs">nikolashood</span>
            {/* <button className="m-1 signin-btn align-center text-sm py-2">Sign In</button> */}
            </div>
            <div className="flex align-center justify-center text-center p-5">
<ArrowRight color="black" size={20} />
            </div>
            
            
        </div>
    )
}

export default SidebarUserProfile