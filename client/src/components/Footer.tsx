import { BikeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import {footerData} from '../assets/assets'

const Footer = () => {
  return (
    <footer className="bg-app-green text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8" >
        {/*top*/}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div>
                <Link to='/' className="flex items-center gap-2 mb-4">
                <BikeIcon className="size-6 text-white"/>
                <span className="">{footerData.brand.name}</span>
                </Link>
                  <p className="max-w-xs mb-5">{footerData.brand.description}</p>
                <div className="flex gap-3">{footerData.brand.socials.map((social, i)=>{
                return(
                    <a key={social.name || i}
                    href={social.link}
                     className="size-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/2">
                        <social.icon/>
                        </a>
                )
            })}</div>
            </div>
           {/*Dynamic Sections*/}
           {footerData.sections.map((section, i)=>{
            return (
                <div key={i}>
                    <h3>{section.title}</h3>
                    <ul className="space-y-2.5">{section.links.map((link, i)=>{
                        return (
                            <li key={i}>
                                {link.path && (
                                    <Link to={link.path} className="text-sm text-gray-300
                                     hover:text-white transition-colors">
                                        {link.label}
                                    </Link>
                                )}
                            </li>
                        )
                    })}</ul>
                </div>
            )
           })}
           {/*contact*/}
           <div>
            <h3 className="text-sm font-semibold mb-4 uppercase">Contact Us</h3>
            <ul className="space-y-3">
                {footerData.contact.map((item, i)=>{
                    const ContactIcon = item.icon;
                    return (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                            {/* Render the extracted component instead of the non-existent <Icon /> */}
                            {ContactIcon && <ContactIcon className='size-4 text-white flex-shrink:0' />} 
                            <span>{item.text}</span>
                        </li>
                    )
                })}
            </ul>
           </div>
          </div>
        {/*bottom*/}
      </div>
    </footer>
  );
};

export default Footer;
