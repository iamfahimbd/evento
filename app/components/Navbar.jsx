import Image from "next/image";
import Link from "next/link";
import SignInOut from "./users/SignInOut";

export default function Navbar() {
  return (
    <>
      <nav>
        <div className="container flex justify-between items-center py-4">
          <div className="nav-brand">
            <Link href="/">
              <Image
                src="/eventologo.png"
                alt="Eventry"
                className="h-[45px]"
                height={100}
                width={100}
              />
            </Link>
          </div>

          <ul className="flex gap-4 text-[#9C9C9C]">
            
            <li><SignInOut /></li>
            <li><Link href="/register">Register</Link></li>
            
          </ul>
        </div>
      </nav>
    </>
  );
}
