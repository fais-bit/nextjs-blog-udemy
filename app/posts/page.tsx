import Link from "next/link";
import { Metadata } from 'next';

export default function FirstPost() {
    return (
        <div>
            <h1>最初の投稿</h1>
            <Link href="/">ホームへ戻る</Link>
        </div>
    );
}

// 1. metadataという名前のオブジェクトをexportする
export const metadata: Metadata = {
  title: '最初の投稿ページ'
}