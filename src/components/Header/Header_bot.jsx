import React from 'react'
import Star from '../../assets/header_bot_star.png'
import Men from '../../assets/men.png'
import facebook from '../../assets/header_bot_facebook.png'
import discord from '../../assets/discord.png'
import telegram from '../../assets/telegram.png'
import youtube from '../../assets/youtube.png'
import liner from '../../assets/liners.png'
import snapchat from '../../assets/snapchat.png'
import twitter from '../../assets/twitter.png'
import women from '../../assets/women.png'

const Header_bot = () => {
  return (
    <>
      <div className="bg-[#F1DFD5] ">
        <div className="relative max-w-277.5 w-full mx-auto ">
          <div className="flex items-center gap-2 py-37 justify-center text-center">
            <div className="w-full flex flex-col items-center gap-2">
              <div className="w-207.75 h-49 flex items-center justify-center ">
                <h1 className='font-bold text-[80px] tracking-normal leading-none'>The best use of social
                  media marketing</h1>
              </div>
              <div className="w-144.25 h-9 ">
                <p className='font-inter font-medium text-[16px] text-center tracking-normal leading-none'>Lorem ipsum dolor sit amet consectetur. Cras feugiat massa pellentesque tortor. Sed massa sit vehicula in ut id donec urna.Lorem ipsum dolor sit</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center py-10 ">
            <button className="cursor-pointer w-52.25 h-14.5 bg-black text-white font-inter font-medium">Start 14 days free trial</button>
            <button className="cursor-pointer w-52.25 h-14.5 border border-black text-black bg-white font-inter font-medium flex items-center gap-2.5 justify-center"><i className="fas fa-play-circle"></i>Watch a demo</button>
          </div>
          <div className="absolute w-full h-full -top-30 -left-40">
            <div className="relative w-full h-full ">
              <img src={Star} alt="Star" className='absolute left-18 top-45.5' />
              <img src={Men} alt="Men" className='absolute left-52.75 top-61.5 w-14.75 h-14.75 rounded-[50%]' />
              <img src={facebook} alt="Facebook" className='absolute left-40.75 top-89 w-20 h-17' />
              <img src={discord} alt="Discord" className='absolute left-70.75 top-105 w-12.25 h-12.25 rounded-[50%]' />
              <img src={telegram} alt="Telegram" className='absolute left-58.25 top-128 w-8.75 h-8.75 rounded-[50%]' />
              <img src={youtube} alt="YouTube" className='absolute left-311.75 top-62.5 w-9 h-6' />
              <img src={liner} alt="Liner" className='absolute left-283 top-52.75' />
              <img src={snapchat} alt="Snapchat" className='absolute left-303.5  top-98.5 w-13.25 h-13.25 rounded-[50%]' />
              <img src={twitter} alt="Twitter" className='absolute left-306.5 top-146 w-11.75 h-11.75 rounded-[50%]' />
              <img src={women} alt="Women" className='absolute left-274 top-99 w-14.75 h-14.75 rounded-[50%]' />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header_bot
