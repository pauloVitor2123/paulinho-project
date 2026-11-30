"use client";

import { useEffect, useRef } from "react";
import { Drawer } from "vaul";
import { X } from "lucide-react";
import { useLang } from "@/i18n/context";
import { EmbeddedContext } from "./embedded";
import { getModule, type ModuleId } from "./modules";
import { useOs } from "./os-context";
import { useMediaQuery } from "./use-media-query";

function WindowBody({ id }: { id: ModuleId }) {
  const { Content } = getModule(id);
  return (
    <EmbeddedContext.Provider value={true}>
      <Content />
    </EmbeddedContext.Provider>
  );
}

/** Desktop: janela estilo OS num <dialog> nativo (foco preso, Esc fecha, top layer). */
function DesktopWindow({ id, onClose }: { id: ModuleId | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (id && !dialog.open) dialog.showModal();
    if (!id && dialog.open) dialog.close();
  }, [id]);

  const mod = id ? getModule(id) : null;
  const meta = id ? t.dock.items[id] : null;
  const Icon = mod?.icon;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={meta?.label}
      className="os-window m-auto h-[min(86dvh,860px)] w-[min(1080px,92vw)] max-w-none overflow-hidden rounded-[16px] border border-border-strong bg-surface p-0 text-foreground shadow-[var(--elev-window)]"
    >
      {id && meta && Icon && (
        <div className="flex h-full flex-col">
          <div className="flex h-11 shrink-0 items-center gap-3 border-b border-border bg-surface-sunken px-4">
            <div className="group/lights flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                aria-label={t.dock.close}
                className="flex size-3 cursor-pointer items-center justify-center rounded-full bg-[#f87171] text-[#450a0a]"
              >
                <X className="size-2 opacity-0 group-hover/lights:opacity-100" strokeWidth={3} aria-hidden="true" />
              </button>
              <span className="size-3 rounded-full bg-[#f59e0b]" aria-hidden="true" />
              <span className="size-3 rounded-full bg-emerald" aria-hidden="true" />
            </div>
            <p className="flex min-w-0 items-center gap-2 text-sm font-medium">
              <Icon className="size-4 text-emerald" aria-hidden="true" />
              {meta.label}
            </p>
            <span className="ml-auto font-mono text-xs text-subtle">{meta.path}</span>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-8">
            <WindowBody id={id} />
          </div>
        </div>
      )}
    </dialog>
  );
}

/** Celular: a mesma seção num bottom-sheet arrastável (vaul). */
function MobileSheet({ id, onClose }: { id: ModuleId | null; onClose: () => void }) {
  const { t } = useLang();
  const meta = id ? t.dock.items[id] : null;
  const Icon = id ? getModule(id).icon : null;

  return (
    <Drawer.Root open={id !== null} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-[60] bg-black/70" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-[70] flex h-[90dvh] flex-col rounded-t-[20px] border-t border-border-strong bg-surface outline-none">
          <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-border-strong" aria-hidden="true" />
          <div className="flex shrink-0 items-center gap-2 border-b border-border px-5 py-3">
            {Icon && <Icon className="size-4 text-emerald" aria-hidden="true" />}
            <Drawer.Title className="text-sm font-medium">{meta?.label}</Drawer.Title>
            <Drawer.Close
              aria-label={t.dock.close}
              className="ml-auto cursor-pointer rounded-md p-1.5 text-muted hover:bg-surface-raised hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </Drawer.Close>
          </div>
          <Drawer.Description className="sr-only">{meta?.path}</Drawer.Description>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pt-4 pb-10" data-vaul-no-drag>
            {id && <WindowBody id={id} />}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export function OsWindow() {
  const { openId, close } = useOs();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return isDesktop ? <DesktopWindow id={openId} onClose={close} /> : <MobileSheet id={openId} onClose={close} />;
}
