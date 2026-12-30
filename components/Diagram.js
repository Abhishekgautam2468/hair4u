'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import Icon from './Icon';

/* A treatment diagram that opens full size */
export default function Diagram({ src, width, height, alt }) {
  const viewer = useRef(null);
  const [open, setOpen] = useState(false); /* the large picture loads only when asked for */
  return (
    <>
      <button type="button" className="enlarge" onClick={() => { setOpen(true); viewer.current.showModal(); }}>
        <Image src={src} width={width} height={height} alt={alt} sizes="(max-width: 60rem) 92vw, 42rem" />
        <span><Icon name="zoom" />View larger</span>
      </button>
      <dialog className="viewer" ref={viewer} aria-label={alt} onClick={(e) => { if (e.target === viewer.current) viewer.current.close(); }}>
        <button type="button" className="button" onClick={() => viewer.current.close()}><Icon name="close" />Close</button>
        {open && <Image src={src} width={width} height={height} alt={alt} unoptimized />}
      </dialog>
    </>
  );
}
