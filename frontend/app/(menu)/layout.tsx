import SideMenu from '@/src/SideMenu';
import '../globals.css';

export default function Layout(
  { children } : { children: React.ReactNode }
) {
  return (
    <main className={`text-foreground bg-background flex`} >
      <SideMenu />
      <section className="w-screen bg-secondary-50 overflow-scroll flex flex-col" >
        {children}
      </section>
    </main>
  );
}
