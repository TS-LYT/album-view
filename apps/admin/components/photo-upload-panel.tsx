'use client';

import type { AdminAlbumSummary, UploadedPhotoView } from '@album-view/shared';
import Image from 'next/image';
import { FormEvent, useState } from 'react';

interface PhotoUploadPanelProps {
  albums: AdminAlbumSummary[];
}

export function PhotoUploadPanel({ albums }: PhotoUploadPanelProps) {
  const [albumId, setAlbumId] = useState(albums[0]?.id ?? '');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedPhoto, setUploadedPhoto] = useState<UploadedPhotoView | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');
    setUploadedPhoto(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const photo = formData.get('photo');

    if (!(photo instanceof File) || photo.size === 0) {
      setErrorMessage('请选择一张照片');
      return;
    }

    setIsUploading(true);
    try {
      const uploadData = new FormData();
      uploadData.set('photo', photo);

      const response = await fetch(`http://127.0.0.1:3001/albums/${albumId}/media/photos`, {
        method: 'POST',
        body: uploadData,
      });

      if (!response.ok) {
        throw new Error(`上传失败：${response.status}`);
      }

      const result = (await response.json()) as UploadedPhotoView;
      setUploadedPhoto(result);
      form.reset();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '上传失败');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <section className="mt-6 rounded-md border border-neutral-200 bg-white p-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-neutral-950">上传照片</h2>
          <p className="text-sm text-neutral-500">原图保存到私有目录，客户只看到预览图和缩略图。</p>
        </div>
      </div>

      <form className="mt-4 grid gap-3 md:grid-cols-[220px_1fr_auto]" onSubmit={handleSubmit}>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-neutral-700">相册</span>
          <select
            value={albumId}
            onChange={(event) => setAlbumId(event.target.value)}
            className="h-10 rounded border border-neutral-300 bg-white px-3 text-sm"
          >
            {albums.map((album) => (
              <option key={album.id} value={album.id}>
                {album.title}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-neutral-700">照片文件</span>
          <input
            name="photo"
            type="file"
            accept="image/*"
            className="h-10 rounded border border-neutral-300 bg-white px-3 py-2 text-sm"
          />
        </label>

        <button
          type="submit"
          disabled={isUploading || !albumId}
          className="self-end rounded bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-neutral-400"
        >
          {isUploading ? '上传中' : '上传'}
        </button>
      </form>

      {errorMessage ? <p className="mt-3 text-sm text-red-600">{errorMessage}</p> : null}

      {uploadedPhoto ? (
        <div className="mt-4 flex items-center gap-4 rounded border border-neutral-200 bg-neutral-50 p-3">
          <div className="relative h-20 w-28 overflow-hidden rounded border border-neutral-200 bg-neutral-100">
            <Image
              src={`http://127.0.0.1:3001${uploadedPhoto.thumbnailUrl}`}
              alt={`${uploadedPhoto.label} 缩略图`}
              fill
              sizes="112px"
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="min-w-0 text-sm">
            <p className="font-medium text-neutral-950">已生成预览版本</p>
            <p className="mt-1 break-all text-neutral-500">{uploadedPhoto.previewUrl}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
