import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useUserStore } from '../store/useUser';
import { Cog, LogOut, PanelLeftOpen, PanelRightOpen, UserRound } from 'lucide-react';
import { useSideBarStore } from '../store/useSideBar';

type Props = {
  children: React.ReactNode;
  moduleName?: string;
  className?: string;
};

const TitleBar = ({ children, moduleName, className } : Props) => {

  const userInfo = useUserStore(state => state.userInfo);
  const open = useSideBarStore(state => state.open);
  const setOpen = useSideBarStore(state => state.setOpen);

  return (
    <header className={`${className} bg-white sticky top-0 h-20 z-10 flex items-center justify-around border-b border-gray-200 shadow-sm`}>
      <section className="w-[5%] flex items-center">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpen(!open)}
          className='ml-2 rounded-full'
        >
          {open ? <PanelRightOpen className='' /> : <PanelLeftOpen className='' />}
        </Button>
      </section>

      <section className="w-[30%] font-bold text-2xl">
        <h1>{moduleName}</h1>
      </section>
      
      <section className="w-[40%] flex items-center justify-around">
        { children }
      </section>
      
      <section className="w-[25%] flex justify-end pr-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="w-12 h-12 cursor-pointer hover:scale-105 transition-transform">
              <AvatarImage src={userInfo?.avatar} alt={`${userInfo?.name} ${userInfo?.lastName}`} />
              <AvatarFallback>
                <UserRound className="h-6 w-6" />
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {userInfo?.name ? userInfo?.name : 'Nombre'} {userInfo?.lastName ? userInfo?.lastName : 'Apellido'}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {userInfo?.email ? userInfo?.email : 'email@example.com'}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href="/" className="flex items-center">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Cerrar sesión</span>
              </a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>
    </header>
  );
};

export default TitleBar;