import { getAllPostIds, getPostData } from "@/lib/posts";

// これが旧構成の fallback: false と同じ役割をします
export const dynamicParams = false;

// 型エラー回避　データの型を定義する
interface PostData {
    title: string;
    date: string;
    blogContentHTML: string;
    id: string;
}

export async function generateStaticParams() {
    return getAllPostIds();
}
// params は Promise として渡ってくるのが最新（Next.js 15以降）のルールです
export default async function Post({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params; // ここで URL の [id] 部分を取り出す
    const postData = await getPostData(id) as PostData;
    
    return(
        <>
        <article>
            <h1 className="headingXl">{postData.title}</h1>
            <div className="lightText">{postData.date}</div>
            <div dangerouslySetInnerHTML={{__html: postData.blogContentHTML}} />
        </article>
        </>
    )
}
