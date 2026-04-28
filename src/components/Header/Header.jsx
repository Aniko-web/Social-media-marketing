import React from 'react'
import Logo from "../../assets/HeaderLogo.svg"
import { Link } from "react-router-dom"

const Header = () => {
    const menu = [
        { id: 1, title: "Demos", path: "/demos" },
        { id: 2, title: "About", path: "/about" },
        { id: 3, title: "Blog", path: "/blog" },
        { id: 4, title: "Contact", path: "/contact" },
    ];
    return (
        <>
            <div className="bg-[#F1DFD5]">
                <div className="max-w-277.5 w-full mx-auto flex items-center justify-between py-6 ">
                    <div className="flex items-center gap-22 p-3.25">
                        <div className="flex items-center gap-2.5">
                            <img src={Logo} alt="Logo" />
                            <Link to="/home" className='text-[16px] font-bold'>Social media</Link>
                        </div>
                        <ul className='flex items-center gap-8.25 '>
                            {menu.map((item) => (
                                <li key={item.id} className='font-medium font-Inter text-[16px]'>
                                    <Link to={item.path}>{item.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex items-center gap-4 p-3.25">
                        <button className='font-inter font-medium text-[16px]' to='/signin'>Sign in</button>
                        <button className="bg-black text-white w-41.25 h-11 font-inter font-medium text-[16px]" to='/signup'>Get started free</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header
