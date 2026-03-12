import Image from "next/image";
import Link from "next/link";
import { name } from "./layout";
import styles from './page.module.css';
import { getPostsData } from '../lib/posts';

// 型エラー回避　データの型を定義する
interface PostData {
  id: string;
  title: string;
  date: string;
  thumbnail: string;
}

export default function Home() {
  const allPostsData = getPostsData() as PostData[];
  console.log(allPostsData);

  return (
    <>
          <header className="header">

    <Image className="borderCircle headerHomeImage"
      src="/images/profile.png" alt={name} width={50} height={50}
    />
    <h2 className="heading2Xl">{name}</h2>
</header>

    <section className="headingMd padding1px">
      <p>
        私はフルスタックエンジニアです。
      </p>
    </section>
    <section className="headingMd padding1px">
      <h2>📝エンジニアのブログ</h2>
    <div className={styles.grid}>
      {allPostsData.map(({id, title, date, thumbnail})=>(
        <article key={id}>
          <Link href={`/posts/${id}`}>
            <Image 
              src={thumbnail} alt={title}
              width={300}
              height={200}
              className={styles.thumbnailImage}/>
          </Link>
          <Link href={`/posts/${id}`} className="boldText">
            {title}
          </Link>
        <br />
        <small className="lightText">{date}</small>
      </article>

      ))}
    </div>
    </section>
    </>
  );
}
