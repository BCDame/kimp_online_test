import Image from "next/image";
import LinkedinLogo from '../../public/linkedIn.svg'


const SidebarCard = () =>{
    return(
        <div className="sidebarCard flex flex-col">
            <Image src={LinkedinLogo} alt="" ></Image>
            <div className="card-content">
<h3 className="text-sm">Sign in Linkedin Account</h3>
            <p >Lorem ipsum dolor amet const</p>
            <button className="m-1 signin-btn align-center text-sm py-2">Sign In</button>
            </div>
            
        </div>
    )
}

export default SidebarCard