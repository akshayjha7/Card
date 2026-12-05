import { FaYoutube, FaFacebook, FaInstagram, FaTelegram, FaRegCommentDots, FaShareNodes, } from "react-icons/fa6";
import Buttons from "./Buttons";
import { CiHeart } from "react-icons/ci";

const UserCard = ({ name, role, likeCount, commentCount, shareCount }) => {
    return (
        <div className='w-[20rem] h-[30rem] bg-amber-500 rounded-xl overflow-hidden shadow-lg shadow-black mb-[1rem]'>

            {/* Top part */}
            <div className='relative  w-full h-[10rem] bg-orange-600'>
                <img className='translate-x-1/2 translate-y-1/4 h-full rounded-full absolute border-6 border-orange-600 p-0.5 bg-white' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDVaEcpMwPF_tQZOGBJJ5SS93zxq8HvQK_RqKbkn3xPQ&s=10" alt="" />
            </div>
            {/* Bottom part */}
            <div className='flex flex-col items-center pt-[3rem]'>
                <h1>{name}</h1>
                <p>{role}</p>
                <div className='flex gap-[1rem] '>
                    <FaYoutube className="bg-[#5C2600] text-5xl p-2 text-white rounded-full mt-[1rem]" />
                    <FaFacebook className="bg-[#3b5998] text-5xl p-2 text-white rounded-full mt-[1rem]" />
                    <FaInstagram className="bg-[#e1306c] text-5xl p-2 text-white rounded-full mt-[1rem]" />
                    <FaTelegram className="bg-[#0088cc] text-5xl p-2 text-white rounded-full mt-[1rem]" />


                </div>

                <div className='flex gap-[2rem]'>
                    <Buttons text="Follow" />
                    <Buttons text="Subscribe" />
                </div>
                {/* <br /> */}
                <div className='flex items-center gap-[1rem]'>
                    <div className='flex items-center text-2xl'>
                        <CiHeart />
                        <span >{likeCount}</span>
                    </div>

                    <Line />

                    <div className='flex items-center text-2xl'>
                        <FaRegCommentDots />
                        <span>{commentCount}</span>
                    </div>

                    <Line />

                    <div className='flex items-center text-2xl'>
                        <FaShareNodes />
                        <span>{shareCount}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

import React from 'react'

const Line = () => {
    return (
        <div className='w-[0.1rem] h-[2rem] bg-black mt-[1rem] mb-[1rem]'>

        </div>
    )
}




export default UserCard
