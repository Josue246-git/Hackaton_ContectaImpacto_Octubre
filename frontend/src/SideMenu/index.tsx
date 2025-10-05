'use client'
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';
import { CircleArrowLeft } from 'lucide-react';
import { useUserStore } from '../shared/store/useUser';
import { links } from './links';
import { useSideBarStore } from '../shared/store/useSideBar';
import { Separator } from '@radix-ui/react-dropdown-menu';

export default function SideMenu() {
  const pathname = usePathname();
  const open = useSideBarStore(state => state.open);
  const clearUserInfo = useUserStore(state => state.clearUserInfo);
  
  return (
    <TooltipProvider>
      <aside
        className={`sticky top-0 h-screen flex flex-col justify-between items-center
          ${open ? 'w-72' : 'w-20'} transition-all duration-500 ease-in
          bg-white border-r border-gray-200 shadow-sm
        `}
      >
      <section
        className={`
          w-full h-20 flex items-center gap-1 py-5 px-2
          font-semibold justify-center
        `}
      >
        <figure className={`max-w-20 max-h-20 flex justify-center items-center bg-transparent ${open ? 'p-4' : 'px-2'} transition-all duration-500 ease-in`}>
          <Image
            src='/login.png'
            alt='Logo'
            width={150}
            height={150}
            className=''
          />
        </figure>
        {open && <p className="hidden sm:flex text-primary-500/90" >Fundacion Favorita</p> }
      </section>

      <section className='flex flex-col items-center h-full my-12'>
        <nav className='flex flex-col gap-5'>
          {links.menuLinks.map((link, index) => {
            if (link.name === '-') {
              return (
                <Separator key={link.name + index} className="border"/>
              )
            };
            const LinkIcon = link.icon;
            return (
              <Tooltip key={link.name + index} delayDuration={200}>
                <TooltipTrigger asChild>
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`
                      max-w-56 flex items-center gap-5 py-2
                      rounded-full text-gray-700
                      font-semibold hover:text-primary hover:bg-primary-50
                      border border-transparent hover:border-primary-100
                      ${pathname.includes(link.href) && 'text-primary bg-primary-50 border-primary-100'}
                      ${open ? 'w-full justify-start px-4' : 'w-14 justify-center'}
                    `}
                  >
                    <LinkIcon className="w-8"/>
                    {open && <p className="hidden sm:flex" >{link.name}</p> }
                  </Link>
                </TooltipTrigger>
                {!open && (
                  <TooltipContent side="right" className="text-white">
                    {link.name}
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </nav>
      </section>
      
      <Link
        href="/login"
        className={`
          max-w-56 flex items-center gap-5 py-2 my-6
          rounded-full text-gray-700
          font-semibold hover:text-primary hover:bg-red-50
          border border-transparent hover:border-primary-100
          ${open ? 'w-48 justify-start px-4' : 'w-14 justify-center'}
        `}
        onClick={() => clearUserInfo()}
      >
        <CircleArrowLeft className="w-8"/>
        {open && <p className="hidden sm:flex" >Cerrar sesión</p> } 
      </Link>
    </aside>
    </TooltipProvider>
  );
}
