import Image from 'next/image';
import Link from 'next/link';
import { demoAlbumCollection } from '../lib/demo-albums';

export default function ClientAlbumCollectionPage() {
  const totalMedia = demoAlbumCollection.albums.reduce((total, album) => total + album.mediaCount, 0);
  const totalSelected = demoAlbumCollection.albums.reduce(
    (total, album) => total + album.selectedCount,
    0,
  );

  return (
    <main className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">Client Albums</p>
            <h1 className="text-xl font-semibold text-neutral-950">{demoAlbumCollection.clientName}的相册集</h1>
          </div>
          <div className="text-right text-sm text-neutral-600">
            <p>{demoAlbumCollection.albums.length} 个相册</p>
            <p className="text-xs">共 {totalMedia} 张预览图</p>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[1fr_280px]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {demoAlbumCollection.albums.map((album) => (
            <Link
              key={album.id}
              href={`/albums/${album.id}`}
              className="group overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] bg-neutral-100">
                <Image
                  src={album.coverThumbnailUrl}
                  alt={`${album.title} 封面`}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-neutral-950">{album.title}</h2>
                    <p className="mt-1 text-sm text-neutral-500">{album.mediaCount} 张照片</p>
                  </div>
                  <span className="rounded bg-neutral-100 px-2 py-1 text-xs font-medium text-neutral-600">
                    进入
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-neutral-500">已选 {album.selectedCount} 张</span>
                  <span className="text-neutral-700">
                    {album.downloadEnabled ? '下载已开放' : '待开放下载'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <aside className="h-fit rounded-md border border-neutral-200 bg-white p-4">
          <h2 className="text-base font-semibold text-neutral-950">相册集状态</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-neutral-500">相册数量</dt>
              <dd className="font-medium">{demoAlbumCollection.albums.length} 个</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">照片总数</dt>
              <dd className="font-medium">{totalMedia} 张</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">当前已选</dt>
              <dd className="font-medium">{totalSelected} 张</dd>
            </div>
          </dl>
        </aside>
      </section>
    </main>
  );
}
