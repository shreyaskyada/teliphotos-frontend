import { Images, MonitorSmartphone, Server } from "lucide-react";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";

const NODES = [
  { icon: MonitorSmartphone, title: "Your device", note: "You pick the photos" },
  { icon: Server, title: "Telephotos", note: "Passes them on, keeps no copy" },
  { icon: Images, title: "Your Telegram channel", note: "Stored here, full size" },
];

/** Where an upload goes: through our server, into your own channel. */
export function UploadPath() {
  return (
    <figure className="rounded-[28px] border border-foreground/[0.07] bg-panel px-6 py-8 sm:px-10 sm:py-10">
      <ol className="flex flex-col md:flex-row md:items-start">
        {NODES.map((node, i) => {
          const last = i === NODES.length - 1;
          return (
            <Fragment key={node.title}>
              <li className="flex items-center gap-4 md:w-52 md:shrink-0 md:flex-col md:gap-3 md:text-center">
                <span
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border ${
                    last
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-foreground/10 bg-foreground/[0.04] text-foreground/70"
                  }`}
                >
                  <node.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium">{node.title}</p>
                  <p className="mt-0.5 text-sm text-foreground/55">{node.note}</p>
                </div>
              </li>
              {!last && (
                <li
                  aria-hidden="true"
                  className="relative ml-7 h-8 w-px bg-foreground/15 [container-type:inline-size] md:mx-2 md:ml-0 md:mt-7 md:h-px md:w-auto md:flex-1"
                >
                  {/* One photo making the trip, first leg then second */}
                  <span
                    className="travel absolute left-0 top-1/2 -mt-[11px] hidden h-[22px] w-[22px] overflow-hidden rounded-[6px] opacity-0 shadow-lg shadow-black/50 ring-1 ring-white/20 md:block"
                    style={{ "--delay": `${i * 2}s` } as CSSProperties}
                  >
                    <Image src="/hero/h8.jpg" alt="" fill sizes="22px" className="object-cover" />
                  </span>
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </figure>
  );
}
