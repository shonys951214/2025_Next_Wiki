import Link from "next/link";

const Header = () => {
  return (
    <header className="container mx-auto h-[100px] flex items-center justify-between bg-lime-500">
      <Link className="p-4" href={"/mainpage"}>
        위키
      </Link>
      <Link className="p-4" href={"/intro"}>
        소개
      </Link>
      <Link className="p-4" href={"/portfolio"}>
        포폴
      </Link>
      <Link className="p-4" href={"/carrer"}>
        이력
      </Link>
    </header>
  );
};

export default Header;
