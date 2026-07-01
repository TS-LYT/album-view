import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AlbumGallery } from '../../../components/album-gallery';
import { demoAlbums, getDemoAlbum } from '../../../lib/demo-albums';

interface AlbumDetailPageProps {
  params: Promise<{
    albumId: string;
  }>;
}

export function generateStaticParams() {
  return demoAlbums.map((album) => ({
    albumId: album.id,
  }));
}

export default async function AlbumDetailPage({ params }: AlbumDetailPageProps) {
  const { albumId } = await params;
  const album = getDemoAlbum(albumId);

  if (!album) {
    notFound();
  }

  const selectedCount = album.media.filter((item) => item.selected).length;

  return (
    <main className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <Link href="/" className="text-xs font-medium text-neutral-500 hover:text-neutral-950">
              返回相册集
            </Link>
            <h1 className="mt-1 text-xl font-semibold text-neutral-950">{album.title}</h1>
          </div>
          <div className="text-right text-sm text-neutral-600">
            <p>已选择 {selectedCount} 张</p>
            <p className="text-xs">预览图非原始质量</p>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[1fr_280px]">
        <AlbumGallery media={album.media} />

        <aside className="h-fit rounded-md border border-neutral-200 bg-white p-4">
          <h2 className="text-base font-semibold text-neutral-950">选片状态</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-neutral-500">相册照片</dt>
              <dd className="font-medium">{album.media.length} 张</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">当前选择</dt>
              <dd className="font-medium">{selectedCount} 张</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">下载权限</dt>
              <dd className="font-medium">{album.downloadEnabled ? '已开放' : '待摄影师开放'}</dd>
            </div>
          </dl>
          <button className="mt-5 w-full rounded bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white">
            提交选片
          </button>
        </aside>
      </section>
    </main>
  );
}
