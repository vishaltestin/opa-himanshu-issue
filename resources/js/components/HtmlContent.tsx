// import parse from 'html-react-parser';
// import DOMPurify from 'dompurify';

// type Props = {
//   html?: string;
//   className?: string;
// };

// export function HtmlContent({ html = '', className }: Props) {
//   if (!html) return null;

//   const normalizedHtml = html.replace(/\u00a0/g, ' ');

//   const cleanHtml = DOMPurify.sanitize(normalizedHtml, {
//     USE_PROFILES: { html: true, svg: true },

//     ADD_TAGS: ['iframe', 'svg', 'path', 'g'],

//     ADD_ATTR: [
//       'class', 'id', 'style', 'href', 'target', 'rel',
//       'src', 'alt', 'title', 'width', 'height', 'loading',
//       'frameborder', 'allow', 'allowfullscreen', 'scrolling', 
//       'name', 'sandbox', 'referrerpolicy'
//     ],

//     FORCE_ALLOW_ATTR: ['allow'],

//     KEEP_CONTENT: true,

//     FORBID_TAGS: ['script'],
//     FORBID_ATTR: ['onerror', 'onclick', 'onload'],

//     ALLOWED_URI_REGEXP: /^(https?:\/\/|mailto:|tel:)/i,

//     ALLOW_UNKNOWN_PROTOCOLS: true, 
//   });

//   return <div className={className}>{parse(cleanHtml)}</div>;
// }

import parse, { domToReact, Element } from "html-react-parser";
import DOMPurify from "dompurify";

type Props = {
  html?: string;
  className?: string;
};

export function HtmlContent({ html = "", className }: Props) {
  if (!html) return null;

  const normalizedHtml = html.replace(/\u00a0/g, " ");

  const cleanHtml = DOMPurify.sanitize(normalizedHtml, {
    USE_PROFILES: { html: true, svg: true },
    ADD_TAGS: ["iframe", "svg", "path", "g"],
    ADD_ATTR: [
      "class", "id", "style", "href", "target", "rel",
      "src", "alt", "title", "width", "height", "loading",
      "frameborder", "allow", "allowfullscreen", "scrolling",
      "name", "sandbox", "referrerpolicy"
    ],
    FORCE_ALLOW_ATTR: ["allow"],
    KEEP_CONTENT: true,
    FORBID_TAGS: ["script"],
    FORBID_ATTR: ["onerror", "onclick", "onload"],
    ALLOWED_URI_REGEXP: /^(https?:\/\/|mailto:|tel:)/i,
    ALLOW_UNKNOWN_PROTOCOLS: true,
  });

  return (
    <div className={className}>
      {parse(cleanHtml, {
        // replace(domNode) {
        //   if (
        //     domNode instanceof Element &&
        //     domNode.name === "img"
        //   ) {
        //     return (
        //       <img
        //         {...domNode.attribs}
        //         referrerPolicy="no-referrer"
        //       />
        //     );
        //   }
        // },
        replace(domNode) {
          if (domNode instanceof Element && domNode.name === "img") {
            const { style, ...rest } = domNode.attribs;

            return (
              <img
                {...rest}
                referrerPolicy="no-referrer"
                className="max-w-full h-auto"
              />
            );
          }
        }

      })}
    </div>
  );
}
