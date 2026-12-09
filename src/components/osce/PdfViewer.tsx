import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import {Download, ExternalLink, FileText, Minus, Plus, X} from 'lucide-react';
import type {PDFDocumentProxy} from 'pdfjs-dist/legacy/build/pdf.mjs';

// Viewer PDF di dalam situs. pdf.js (build legacy agar jalan di browser HP lama) baru dimuat saat viewer dibuka,
// jadi tidak menambah berat halaman lain. Halaman dirender ke canvas selebar layar, sehingga tampil sama di HP dan laptop.
async function openPdf(url: string): Promise<PDFDocumentProxy> {
  const [pdfjs, worker] = await Promise.all([import('pdfjs-dist/legacy/build/pdf.mjs'), import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  return pdfjs.getDocument({url}).promise;
}

const ZOOMS = [0.75, 1, 1.25, 1.5, 2, 3];

function Pages({doc, zoom}: {doc: PDFDocumentProxy; zoom: number}) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return <div ref={box} className="pdf-pages">
    {width > 0 && Array.from({length: doc.numPages}, (_, i) => <Page key={i} doc={doc} n={i + 1} width={width * zoom}/>)}
  </div>;
}

function Page({doc, n, width}: {doc: PDFDocumentProxy; n: number; width: number}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ratio, setRatio] = useState(1.414);
  useEffect(() => {
    let task: {cancel: () => void; promise: Promise<unknown>} | undefined, live = true;
    doc.getPage(n).then(page => {
      if (!live || !canvas.current) return;
      const base = page.getViewport({scale: 1});
      setRatio(base.height / base.width);
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const vp = page.getViewport({scale: (width / base.width) * dpr});
      const c = canvas.current;
      c.width = Math.floor(vp.width);
      c.height = Math.floor(vp.height);
      task = page.render({canvasContext: c.getContext('2d')!, viewport: vp});
      task.promise.catch(() => {});
    });
    return () => { live = false; task?.cancel(); };
  }, [doc, n, width]);
  return <canvas ref={canvas} className="pdf-page" style={{width, height: width * ratio}} aria-label={`Halaman ${n}`} role="img"/>;
}

export function PdfDialog({url, title, onClose}: {url: string; title: string; onClose: () => void}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState(false);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    dlg.current?.showModal();
    let live = true, loaded: PDFDocumentProxy | undefined;
    openPdf(url).then(d => { loaded = d; if (live) setDoc(d); else d.destroy(); }).catch(() => { if (live) setError(true); });
    return () => { live = false; loaded?.destroy(); };
  }, [url]);
  const step = (d: number) => setZoom(z => ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, ZOOMS.indexOf(z) + d))]);
  const file = url.split('/').pop();
  return <dialog ref={dlg} className="pdf-dialog" aria-labelledby="pdf-judul" onClose={onClose}>
    <header className="pdf-bar">
      <h2 id="pdf-judul">{title}</h2>
      <div className="pdf-tools">
        {doc && <span className="pdf-count">{doc.numPages} halaman</span>}
        <button type="button" className="icon-button" onClick={() => step(-1)} disabled={zoom === ZOOMS[0]} aria-label="Perkecil"><Minus size={20}/></button>
        <button type="button" className="pdf-zoom" onClick={() => setZoom(1)} aria-label="Kembali ke lebar layar">{Math.round(zoom * 100)}%</button>
        <button type="button" className="icon-button" onClick={() => step(1)} disabled={zoom === ZOOMS.at(-1)} aria-label="Perbesar"><Plus size={20}/></button>
        <a className="icon-button" href={url} target="_blank" rel="noopener noreferrer" aria-label="Buka di tab baru" title="Buka di tab baru"><ExternalLink size={19}/></a>
        <a className="icon-button" href={url} download={file} aria-label="Unduh PDF" title="Unduh PDF"><Download size={19}/></a>
        <button type="button" className="icon-button" onClick={() => dlg.current?.close()} aria-label="Tutup"><X size={22}/></button>
      </div>
    </header>
    <div className="pdf-body">
      {error ? <p className="pdf-msg">PDF gagal dimuat di sini. <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">Buka langsung</a></p>
        : !doc ? <p className="pdf-msg" role="status">Memuat PDF…</p>
        : <Pages doc={doc} zoom={zoom}/>}
    </div>
  </dialog>;
}

/** Tombol yang membuka PDF di viewer. */
export function PdfButton({url, title, className = 'btn btn-sm', children}: {url: string; title: string; className?: string; children?: ReactNode}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return <>
    <button type="button" className={className} onClick={() => setOpen(true)} aria-haspopup="dialog"><FileText size={17} aria-hidden="true"/>{children || 'Lihat PDF'}</button>
    {open && <PdfDialog url={url} title={title} onClose={close}/>}
  </>;
}
