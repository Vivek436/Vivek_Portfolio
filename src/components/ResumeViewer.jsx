import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
// Bundle the worker locally. The old CDN URL pointed at `pdf.worker.min.js`,
// which doesn't exist for pdf.js v5 (it ships `.mjs`) — that's why the resume never showed.
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { ScrollTrigger } from "../lib/scroll";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function ResumeViewer({ file }) {
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  return (
    <a
      href={file}
      target="_blank"
      rel="noreferrer"
      className="resume__preview_link"
      data-cursor="Open"
      aria-label="Open resume in full screen"
    >
      <div ref={box} className="resume__viewer">
        {failed ? (
          <div className="resume__loading">Preview unavailable — click to open the PDF</div>
        ) : (
          width > 0 && (
            <Document
              file={file}
              loading={<div className="resume__loading">Loading resume…</div>}
              onLoadError={() => setFailed(true)}
            >
              <Page
                pageNumber={1}
                width={width}
                loading={null}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                onRenderSuccess={() => ScrollTrigger.refresh()}
              />
            </Document>
          )
        )}
      </div>

      <div className="resume__preview_overlay">
        <span>OPEN IN FULL SCREEN ↗</span>
      </div>
    </a>
  );
}
