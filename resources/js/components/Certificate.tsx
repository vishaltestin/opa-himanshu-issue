import { useEffect, useRef } from "react";
import useFancybox from "./FancyBoxWrapper";

type Props = {
  html?: string;
  open: boolean;
  onClose: () => void;
};

export function CertificatePreview({ html, open, onClose }: Props) {
  const [setRoot] = useFancybox({
    Toolbar: {
      display: ["close"],
    },
    iframe: {
      preload: false,
    },
  });

  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open || !html || !linkRef.current) return;

    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Certificate</title>
        </head>
        <body style="margin:0;background:#e5e7eb;">
          ${html}
        </body>
      </html>
    `;

    const blob = new Blob([fullHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    linkRef.current.href = url;
    linkRef.current.click();

    return () => {
      URL.revokeObjectURL(url);
      onClose();
    };
  }, [open, html, onClose]);

  return (
    <div ref={setRoot}>
      <a
        ref={linkRef}
        data-fancybox
        data-type="iframe"
        style={{ display: "none" }}
      />
    </div>
  );
}
