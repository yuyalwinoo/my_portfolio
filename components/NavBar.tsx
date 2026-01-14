// "use client";
// import Image from 'next/image'
// import { ThemeToggle } from './DarkMode'
// import Logo from './Logo'
// import Link from 'next/link'
// import { usePathname } from 'next/navigation'

// const NavBar = () => {
//     const menus = [
//         {
//             id:1,
//             title: 'home',
//             link: '/'
//         },
//         {
//             id:2,
//             title: 'experiences',
//             link: '/experiences'
//         },
//         {
//             id:3,
//             title: 'projects',
//             link: '/projects'
//         },
//         {
//             id:4,
//             title: 'skills',
//             link: '/skills'
//         }
//     ]
//     const pathname = usePathname();
//     return (
//         <nav className='flex justify-between items-center p-4'>
//             <div>
//                 <Logo/>
//             </div>
//             <div className='flex justify-between items-center gap-4 font-bold'>
//                 {
//                     menus.map(menu=>(
//                         <Link 
//                             href={menu.link} 
//                             key={menu.id} 
//                             className={`hover-underline link ${pathname === menu.link ? 'active' : ''}`}
//                         >
//                             {menu.title}
//                         </Link>
//                     ))
//                 }
//             </div>

//             <div>
//                 <ThemeToggle/>
//             </div>
//         </nav>
//     )
// }

// export default NavBar


'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { ThemeToggle } from './DarkMode';
import { Menu, X } from 'lucide-react';

const NavBar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menus = [
    { id: 1, title: 'About', link: '/' },
    { id: 2, title: 'Experiences', link: '/experiences' },
    { id: 3, title: 'Projects', link: '/projects' },
    { id: 4, title: 'Skills', link: '/skills' },
  ];

  return (
    <nav className="flex justify-between items-center p-4 border-b relative z-50">
      {/* Logo */}
      <div>
        <Logo />
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex gap-6 font-bold">
        {menus.map((menu) => (
          <Link
            key={menu.id}
            href={menu.link}
            className={`hover-underline link ${pathname === menu.link ? 'active' : ''}`}
          >
            {menu.title}
          </Link>
        ))}
      </div>

      {/* Theme toggle on desktop */}
      <div className="hidden md:block">
        <ThemeToggle />
      </div>

      {/* Mobile menu toggle button */}
      <button className="md:hidden z-50" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Full-screen overlay menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-white dark:bg-black flex flex-col justify-center items-center space-y-6 z-40 transition-all">
          {menus.map((menu) => (
            <Link
              key={menu.id}
              href={menu.link}
              className={`hover-underline link ${pathname === menu.link ? 'active' : ''}`}
            //   className={`text-xl font-bold ${
            //     pathname === menu.link ? 'text-blue-600 underline' : ''
            //   }`}
              onClick={() => setIsOpen(false)}
            >
              {menu.title}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      )}
    </nav>
  );
};

export default NavBar;
