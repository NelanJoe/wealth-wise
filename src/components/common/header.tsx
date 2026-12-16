import { Link, NavLink } from "react-router-dom";
import { AlignJustifyIcon, LogOutIcon } from "lucide-react";

import { useCurrentUser, useLogout, useMediaQuery } from "@/hooks";
import { links } from "@/libs/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

export default function Header() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <header className="sticky top-0 z-30 bg-white border-b">
      <nav className="flex flex-row items-center justify-between h-20 max-w-5xl px-4 mx-auto">
        <Link to="/">
          <img
            src="/assets/logo.webp"
            alt="Wealth Wise"
            className="object-cover w-32"
            width={592}
            height={224}
            fetchPriority="high"
            decoding="async"
          />
        </Link>
        {isDesktop && <DesktopView />}
        {!isDesktop && <MobileView />}
      </nav>
    </header>
  );
}

const DesktopView = () => {
  const { data: currentUser } = useCurrentUser();

  const { logout } = useLogout();
  const onLogout = () => logout();

  return (
    <div className="flex items-center gap-4">
      {links.map((link) => (
        <NavLink
          key={link.name}
          to={link.href}
          className={({ isActive }) =>
            isActive
              ? "font-medium text-blue-500"
              : "font-medium hover:text-blue-500 transition-all duration-150 ease-in-out"
          }
        >
          {link.name}
        </NavLink>
      ))}
      <div>
        {currentUser ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Avatar>
                  <AvatarImage
                    src={currentUser.photoURL}
                    alt={currentUser.displayName}
                  />
                  <AvatarFallback>
                    {currentUser.displayName?.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Button
                  type="button"
                  size="sm"
                  onClick={onLogout}
                  variant="destructive"
                  className="w-full hover:border-red-500 transition-colors duration-150 ease-in-out"
                >
                  <LogOutIcon className="w-4 h-4" /> <span>Keluar</span>
                </Button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            asChild
            className="bg-blue-500 rounded-lg hover:bg-blue-500/80"
          >
            <Link to="/login">Masuk</Link>
          </Button>
        )}
      </div>
    </div>
  );
};

const MobileView = () => {
  const { data: currentUser } = useCurrentUser();

  const { logout } = useLogout();
  const onLogout = () => logout();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Buka menu navigasi"
          className="h-11 w-11"
        >
          <AlignJustifyIcon className="w-5 h-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="text-left">Wealth Wise</SheetTitle>
          <SheetDescription className="text-left">
            Jelajahi halaman Wealth Wise.
          </SheetDescription>
        </SheetHeader>
        <nav
          aria-label="Navigasi utama"
          className="mt-8 flex flex-col gap-2"
        >
          {links.map((link) => (
            <SheetClose asChild key={link.name}>
              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  isActive
                    ? "block rounded-md px-3 py-2 font-medium text-blue-500"
                    : "block rounded-md px-3 py-2 font-medium transition-colors hover:bg-gray-100 hover:text-blue-500"
                }
              >
                {link.name}
              </NavLink>
            </SheetClose>
          ))}
          {currentUser ? (
            <SheetClose asChild>
              <Button
                variant="destructive"
                className="mt-2 justify-start"
                onClick={onLogout}
              >
                <LogOutIcon className="w-4 h-4" aria-hidden="true" />
                <span>Keluar</span>
              </Button>
            </SheetClose>
          ) : (
            <Button
              asChild
              className="mt-2 bg-blue-500 rounded-lg hover:bg-blue-500/80"
            >
              <Link to="/login">Masuk</Link>
            </Button>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
};
