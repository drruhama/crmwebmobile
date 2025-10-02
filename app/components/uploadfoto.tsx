// components/UploadWidget.tsx
'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    cloudinary: any;
  }
}

export default function UploadWidget({ onUpload }: { onUpload: (url: string) => void }) {
  useEffect(() => {
    // Load the Cloudinary widget script
    const script = document.createElement('script');
    script.src = 'https://widget.cloudinary.com/v2.0/global/all.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleUpload = () => {
    if (!window.cloudinary) return;

    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: 'dzywdla2j',
        uploadPreset: 'fotocrm',
        sources: ['local', 'url', 'camera'],
        resourceType: 'image',
        //clientAllowedFormats: ['jpg', 'png', 'gif', 'webp'],
       // cropping: true, // optional
        multiple: false,
       // folder: 'uploads', // optional
        transformation: [
          { width: 100, height: 100, crop: 'limit' }, // example transformation
        ],
      },
      (error: any, result: any) => {
        if (!error && result.event === 'success') {
          const transformedUrl = result.info.secure_url;
          onUpload(transformedUrl);
        }
      }
    );

    widget.open();
  };

  return (
    <div
      role="button"
      onClick={handleUpload}
      className="m-1 bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600"
    >
      <p className='text-sm text-center'>Ambil Foto</p>
    </div>
  );
}
