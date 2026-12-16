"use client";
import { useEffect, useRef, useState } from "react";

// Evidence thumbnails that open in an accessible viewer (native <dialog>):
// focus is trapped by the browser, Escape closes, focus returns to the
// thumbnail, and the image can be zoomed with a button or by clicking it.
export default function EvidenceGallery({ items }) {
  const dlg = useRef(null);
  const opener = useRef(null);
  const [open, setOpen] = useState(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClose = () => { setOpen(null); setZoom(false); opener.current?.focus(); };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const show = (k, e) => { opener.current = e.currentTarget; setOpen(k); setZoom(false); dlg.current?.showModal(); };
  const item = open !== null ? items[open] : null;

  return (
    <>
      <ul className="ev-grid">
        {items.map((it, k) => (
          <li key={it.src}>
            <figure>
              <button type="button" className="ev-thumb" onClick={(e) => show(k, e)} aria-label={`Enlarge: ${it.alt}`}>
                <img src={it.src} alt="" width={it.width} height={it.height} loading="lazy" />
              </button>
              <figcaption>{it.kind && <b>{it.kind === "before" ? "Before" : it.kind === "after" ? "After" : "Evidence"}{it.date ? ` · ${it.date}` : ""}</b>}{it.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} className="ev-dialog" aria-label={item ? item.caption : "Evidence viewer"} onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        {item && (
          <div className="ev-inner">
            <div className="ev-bar">
              <p>{item.caption}</p>
              <div className="btn-row">
                <button type="button" className="btn btn-line btn-sm" onClick={() => setZoom((z) => !z)} aria-pressed={zoom}>{zoom ? "Zoom out" : "Zoom in"}</button>
                <button type="button" className="btn btn-sm" onClick={() => dlg.current.close()} autoFocus>Close</button>
              </div>
            </div>
            <div className={`ev-stage ${zoom ? "zoomed" : ""}`} tabIndex={0} aria-label="Image, scroll to pan when zoomed">
              <img src={item.src} alt={item.alt} width={item.width} height={item.height} onClick={() => setZoom((z) => !z)} />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
