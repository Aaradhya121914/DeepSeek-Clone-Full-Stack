'use client';
import Image from "next/image";
import { useState } from "react";
import menu from "@/public/assets/menu_icon.svg";
import chat_icon from "@/public/assets/chat_icon.svg";
import assets from "@/public/assets/assets.js";
import Sidebar from "@/Components/Sidebar";
import Promptbox from "@/Components/Promptbox";
import Message from "@/Components/Message";

export default function Home() {
  const [expandSlidebar, setExpandSlidebar] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  return (
   <div>
   <div className="flex h-screen">
    <Sidebar expandSlidebar={expandSlidebar} setExpandSlidebar={setExpandSlidebar} />
    <div className="flex-1 flex flex-col items-center justify-center px-4 pb-8 bg-[#292a2d] text-white relative">
      <div className="md:hidden absolute px-4 top-6 flex items-center justify-between w-full">
        <Image onClick={() =>(expandSlidebar ? setExpandSlidebar(false):setExpandSlidebar(true))}
         className="rotate-180" src={menu} alt="menu icon" />
        <Image className="opacity-70" src={chat_icon} alt="chat icon" />
      </div>

       {messages.length ===0 ?(
        <>
        <div className="flex items-center gap-3">
          <Image src={assets.logo_icon} alt="logo icon" className="h-16"/>
          <p className="text-2xl font-medium">Hi,I'm DeepSeek.</p>
        </div>
         <p className="test-sm mt-2">How can I help you today?</p>
        </>
       ):(
        <div className="n">
         <Message role="user" content="Hello, I need help with my account."/>
        </div>
       )}
       <Promptbox isLoading={isLoading} setIsLoading={setIsLoading} />
       <p className="text-xs absolute bottom-1 text-gray-500">AI-generated,for reference only </p>
    </div>
   </div>
   </div>
  );
}
