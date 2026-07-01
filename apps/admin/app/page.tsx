import type { AdminAlbumSummary } from '@album-view/shared';
import Image from 'next/image';
import { PhotoUploadPanel } from '../components/photo-upload-panel';

const albums: AdminAlbumSummary[] = [
  {
    id: 'album-wedding-001',
    title: '婚礼精选相册',
    mediaCount: 6,
    selectedCount: 2,
    downloadEnabled: false,
  },
  {
    id: 'album-getting-ready-001',
    title: '婚礼晨袍花絮',
    mediaCount: 6,
    selectedCount: 1,
    downloadEnabled: false,
  },
  {
    id: 'album-family-001',
    title: '家人合影',
    mediaCount: 6,
    selectedCount: 0,
    downloadEnabled: false,
  },
];

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">Admin</p>
            <h1 className="text-xl font-semibold text-neutral-950">相册管理后台</h1>
          </div>
          <button className="rounded bg-neutral-950 px-4 py-2 text-sm font-medium text-white">
            新建相册
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Metric label="相册数量" value={String(albums.length)} />
          <Metric
            label="客户已选"
            value={String(albums.reduce((total, album) => total + album.selectedCount, 0))}
          />
          <Metric
            label="待处理下载"
            value={String(albums.filter((album) => !album.downloadEnabled).length)}
          />
        </div>

        <PhotoUploadPanel albums={albums} />

        <div className="mt-6 overflow-hidden rounded-md border border-neutral-200 bg-white">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-neutral-100 text-left text-neutral-600">
              <tr>
                <th className="px-4 py-3 font-medium">封面</th>
                <th className="px-4 py-3 font-medium">相册</th>
                <th className="px-4 py-3 font-medium">照片数</th>
                <th className="px-4 py-3 font-medium">已选</th>
                <th className="px-4 py-3 font-medium">下载</th>
              </tr>
            </thead>
            <tbody>
              {albums.map((album) => (
                <tr key={album.id} className="border-t border-neutral-200">
                  <td className="px-4 py-3">
                    <div className="relative h-14 w-20 overflow-hidden rounded border border-neutral-200 bg-neutral-100">
                      <Image
                        src="/media/albums/album-wedding-001/thumbnail/photo-001/photo-001.jpg"
                        alt={`${album.title} 封面`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-neutral-950">{album.title}</div>
                    <div className="text-xs text-neutral-500">{album.id}</div>
                  </td>
                  <td className="px-4 py-3 text-neutral-700">{album.mediaCount}</td>
                  <td className="px-4 py-3 text-neutral-700">{album.selectedCount}</td>
                  <td className="px-4 py-3 text-neutral-700">
                    {album.downloadEnabled ? '已开放' : '未开放'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="rounded-md border border-neutral-200 bg-white p-4">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-neutral-950">{value}</p>
    </div>
  );
}
