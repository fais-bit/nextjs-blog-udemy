import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import { name } from "../layout";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
          <header className="header">
        <Link href="/">
            <Image className="borderCircle headerImage"
              src="/images/profile.png" alt={name} width={50} height={50}
            />
        </Link>
        <h2 className="headingLg">
          <Link href="/" className="colorInherit">{name}</Link>
        </h2>
</header>

      <main>{children}</main>

      {/* ここに「ホームへ戻る」を書けば、全記事ページに自動で付く */}
      <div className="backToHome">
        <Link href="/">← ホームへ戻る</Link>
      </div>
    </>
  );
}