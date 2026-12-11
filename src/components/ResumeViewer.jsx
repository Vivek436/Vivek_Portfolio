
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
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
    const ro = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });

    if (box.current) ro.observe(box.current);

    return () => ro.disconnect();
  }, []);

  return (
    <div className="resume__preview">
      <a
        href={file}
        target="_blank"
        rel="noopener noreferrer"
        className="resume__preview_link"
        aria-label="Open complete resume in a new tab"
        title="Click to view complete resume"
      >
        <div ref={box} className="resume__viewer">
          {failed ? (
            <div className="resume__loading">
              Preview unavailable — Open full resume
            </div>
          ) : (
            width > 0 && (
              <Document
                file={file}
                loading={
                  <div className="resume__loading">
                    Loading resume…
                  </div>
                }
                onLoadError={() => setFailed(true)}
              >
                <Page
                  pageNumber={1}
                  width={width}
                  loading={null}
                  onRenderSuccess={() => ScrollTrigger.refresh()}
                />
              </Document>
            )
          )}

          <div className="resume__preview_overlay">
            <span>VIEW FULL RESUME ↗</span>
          </div>
        </div>
      </a>

      <div className="resume__scroll_hint">
        <span className="resume__scroll_line"></span>
        <span>There's more below · Click to explore full resume</span>
      </div>
    </div>
  );
}
