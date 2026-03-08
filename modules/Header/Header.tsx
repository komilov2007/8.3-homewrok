'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Teachers', href: '/teacher' },
    { name: 'Students', href: '/students' },
    { name: 'Debt', href: '/debt' },
  ];

  return (
    <header className="border-b bg-white flex items-center">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <nav>
          <ul className="flex gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`font-medium transition ${
                      isActive
                        ? 'text-blue-600'
                        : 'text-black hover:text-blue-500'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
