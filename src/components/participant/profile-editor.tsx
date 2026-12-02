"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import * as React from "react";
import { ApiRequestError, apiFetch } from "@/lib/api-client";
import { INTERESTS_MAX, WISHLIST_MAX_ITEMS, profileSchema, type ProfileDTO, type ProfileInput } from "@/lib/contracts";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/field";
import { TagInput } from "./tag-input";

interface Item {
  key: string;
  name: string;
  description: string;
  url: string;
}
interface State {
  about: string;
  interests: string[];
  dislikes: string;
  notes: string;
  wishlist: Item[];
}

let keySeq = 0;
/** Keys for rows added in the browser (server rows use their ids, so SSR and hydration agree). */
const nextKey = () => `new-${++keySeq}`;

function fromDTO(p: ProfileDTO): State {
  return {
    about: p.about ?? "",
    interests: p.interests,
    dislikes: p.dislikes ?? "",
    notes: p.notes ?? "",
    wishlist: p.wishlist.map((w) => ({ key: w.id, name: w.name, description: w.description ?? "", url: w.url ?? "" })),
  };
}

function toInput(s: State): ProfileInput {
  return {
    about: s.about,
    interests: s.interests,
    dislikes: s.dislikes,
    notes: s.notes,
    wishlist: s.wishlist.map((w) => ({ name: w.name, description: w.description, url: w.url.trim() })),
  };
}

const snapshot = (s: State) => JSON.stringify(toInput(s));

/** Santa profile + wishlist editor. PUT /api/p/[pid]/profile with the whole profile. */
export function ProfileEditor({ participantId, initial, readOnly = false }: { participantId: string; initial: ProfileDTO; readOnly?: boolean }) {
  const [state, setState] = React.useState<State>(() => fromDTO(initial));
  const [saved, setSaved] = React.useState(() => snapshot(fromDTO(initial)));
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const inFlight = React.useRef(false);
  const [formError, setFormError] = React.useState<string>();
  const [justSaved, setJustSaved] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);
  const dirty = snapshot(state) !== saved;

  React.useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  function update(patch: Partial<State>) {
    setState((s) => ({ ...s, ...patch }));
    setJustSaved(false);
  }
  function updateItem(key: string, patch: Partial<Item>, errorKey?: string) {
    setState((s) => ({ ...s, wishlist: s.wishlist.map((w) => (w.key === key ? { ...w, ...patch } : w)) }));
    if (errorKey && errors[errorKey]) setErrors((e) => ({ ...e, [errorKey]: "" }));
    setJustSaved(false);
  }
  function moveItem(index: number, dir: -1 | 1) {
    setState((s) => {
      const list = [...s.wishlist];
      const [it] = list.splice(index, 1);
      list.splice(index + dir, 0, it);
      return { ...s, wishlist: list };
    });
    setErrors({});
    setJustSaved(false);
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-move="${index + dir}-${dir < 0 ? "up" : "down"}"]`)?.focus());
  }
  function removeItem(index: number) {
    setState((s) => ({ ...s, wishlist: s.wishlist.filter((_, i) => i !== index) }));
    setErrors({});
    setJustSaved(false);
  }
  function addItem() {
    setState((s) => ({ ...s, wishlist: [...s.wishlist, { key: nextKey(), name: "", description: "", url: "" }] }));
    setJustSaved(false);
    requestAnimationFrame(() => {
      const inputs = formRef.current?.querySelectorAll<HTMLInputElement>('[data-item-name="true"]');
      inputs?.[inputs.length - 1]?.focus();
    });
  }

  function focusError(errs: Record<string, string>) {
    const first = Object.keys(errs).find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (readOnly || inFlight.current || !dirty) return;
    setFormError(undefined);
    // Drop completely empty wishlist rows instead of failing on them.
    const cleaned: State = { ...state, wishlist: state.wishlist.filter((w) => w.name.trim() || w.description.trim() || w.url.trim()) };
    setState(cleaned);
    const parsed = profileSchema.safeParse(toInput(cleaned));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[issue.path.join(".")] ??= issue.message;
      setErrors(errs);
      requestAnimationFrame(() => focusError(errs));
      return;
    }
    setErrors({});
    inFlight.current = true;
    setJustSaved(false);
    setPending(true);
    try {
      const res = await apiFetch<ProfileDTO>(`/api/p/${participantId}/profile`, { method: "PUT", body: parsed.data });
      const next = fromDTO(res);
      // Keep newer typing and preserve input identity when the server normalizes a row.
      setState(current => current === cleaned ? {
        ...next,
        wishlist: next.wishlist.map((row, i) => ({ ...row, key: cleaned.wishlist[i]?.key ?? row.key })),
      } : current);
      setSaved(snapshot(next));
      setJustSaved(true);
    } catch (err) {
      if (err instanceof ApiRequestError && Object.keys(err.fields).length) {
        setErrors(err.fields);
        requestAnimationFrame(() => focusError(err.fields));
      } else if (err instanceof ApiRequestError && err.code === "UNAUTHORIZED") {
        setFormError("Your session has expired. Open the private link from your email again, then save.");
      } else {
        setFormError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      }
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  const disabled = readOnly || pending;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6 pb-28">
      <Card>
        <CardHeader title="About you" description="Tell your Santa a little about yourself. Only the person who draws your name can read this." />
        <div className="space-y-5">
          <Field id="about" label="About me" optional error={errors.about}>
            {(aria) => (
              <Textarea
                {...aria}
                data-field="about"
                maxLength={1000}
                readOnly={readOnly}
                placeholder="I love cozy evenings, board games and anything with cardamom."
                value={state.about}
                onChange={(e) => update({ about: e.target.value })}
              />
            )}
          </Field>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="interests" className="text-[0.9375rem] font-bold text-ink-900">
              Interests <span className="font-normal text-ink-500">(optional)</span>
            </label>
            {!readOnly && (
              <p id="interests-hint" className="text-sm text-ink-500">
                Type one and press Enter or a comma. Up to {INTERESTS_MAX}.
              </p>
            )}
            {readOnly ? (
              <p className="text-ink-700">{state.interests.length ? state.interests.join(", ") : "None added"}</p>
            ) : (
              <TagInput
                id="interests"
                describedBy="interests-hint"
                value={state.interests}
                max={INTERESTS_MAX}
                placeholder="e.g. hiking, tea, sci-fi"
                onChange={(interests) => update({ interests })}
              />
            )}
            {errors.interests && <p className="text-sm font-bold text-berry-700">{errors.interests}</p>}
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Wishlist"
          description={`Gift ideas, with links if you have them. ${state.wishlist.length} of ${WISHLIST_MAX_ITEMS}.`}
        />
        {state.wishlist.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line-strong px-4 py-6 text-center text-ink-500">
            Your wishlist is empty. What’s something you’d like to unwrap?
          </p>
        ) : (
          <ol className="space-y-4">
            {state.wishlist.map((item, i) => {
              const base = `wishlist.${i}`;
              return (
                <li key={item.key} className="rounded-xl border border-paper-line bg-paper p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-lg font-bold text-cranberry" aria-hidden>
                      {i + 1}.
                    </p>
                    {!readOnly && (
                      <div className="flex gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="px-3"
                          data-move={`${i}-up`}
                          disabled={i === 0 || disabled}
                          onClick={() => moveItem(i, -1)}
                          aria-label={`Move idea ${i + 1} up`}
                        >
                          <ArrowUp aria-hidden />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="px-3"
                          data-move={`${i}-down`}
                          disabled={i === state.wishlist.length - 1 || disabled}
                          onClick={() => moveItem(i, 1)}
                          aria-label={`Move idea ${i + 1} down`}
                        >
                          <ArrowDown aria-hidden />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="px-3 text-berry-700"
                          disabled={disabled}
                          onClick={() => removeItem(i)}
                          aria-label={`Remove idea ${i + 1}${item.name ? `: ${item.name}` : ""}`}
                        >
                          <Trash2 aria-hidden />
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="mt-2 grid gap-4">
                    <Field id={`wl-${item.key}-name`} label={`Idea ${i + 1}`} error={errors[`${base}.name`]}>
                      {(aria) => (
                        <Input
                          {...aria}
                          data-field={`${base}.name`}
                          data-item-name="true"
                          maxLength={120}
                          readOnly={readOnly}
                          placeholder="A green wool scarf"
                          value={item.name}
                          onChange={(e) => updateItem(item.key, { name: e.target.value }, `${base}.name`)}
                        />
                      )}
                    </Field>
                    <Field id={`wl-${item.key}-desc`} label="Details" optional error={errors[`${base}.description`]}>
                      {(aria) => (
                        <Input
                          {...aria}
                          data-field={`${base}.description`}
                          maxLength={500}
                          readOnly={readOnly}
                          placeholder="Size, colour, any brand you like"
                          value={item.description}
                          onChange={(e) => updateItem(item.key, { description: e.target.value }, `${base}.description`)}
                        />
                      )}
                    </Field>
                    <Field id={`wl-${item.key}-url`} label="Link" optional error={errors[`${base}.url`]}>
                      {(aria) => (
                        <Input
                          {...aria}
                          data-field={`${base}.url`}
                          type="url"
                          inputMode="url"
                          maxLength={2048}
                          readOnly={readOnly}
                          placeholder="https://"
                          value={item.url}
                          onChange={(e) => updateItem(item.key, { url: e.target.value }, `${base}.url`)}
                        />
                      )}
                    </Field>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
        {!readOnly && (
          <Button
            type="button"
            variant="secondary"
            className="mt-4 w-full sm:w-auto"
            onClick={addItem}
            disabled={state.wishlist.length >= WISHLIST_MAX_ITEMS || disabled}
          >
            <Plus aria-hidden /> {state.wishlist.length >= WISHLIST_MAX_ITEMS ? `That’s ${WISHLIST_MAX_ITEMS}, the most you can add` : "Add a gift idea"}
          </Button>
        )}
      </Card>

      <Card>
        <CardHeader title="Good to know" />
        <div className="space-y-5">
          <Field id="dislikes" label="Things I don’t want" optional hint="Allergies, things you already have, no-gos." error={errors.dislikes}>
            {(aria) => (
              <Textarea
                {...aria}
                data-field="dislikes"
                maxLength={1000}
                readOnly={readOnly}
                value={state.dislikes}
                onChange={(e) => update({ dislikes: e.target.value })}
              />
            )}
          </Field>
          <Field id="notes" label="Additional notes" optional error={errors.notes}>
            {(aria) => (
              <Textarea
                {...aria}
                data-field="notes"
                maxLength={1000}
                readOnly={readOnly}
                value={state.notes}
                onChange={(e) => update({ notes: e.target.value })}
              />
            )}
          </Field>
        </div>
      </Card>

      {readOnly && formError && <Alert tone="error">{formError}</Alert>}

      {!readOnly && (
        <div className="sticky bottom-0 z-10 -mx-4 border-t border-paper-line bg-cream-50 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:mx-0 sm:rounded-lg sm:border sm:px-5 sm:shadow-[var(--shadow-paper)]">
          {/* A failed save keeps everything typed; the reason sits right beside the action. */}
          {formError && (
            <p role="alert" className="mb-3 rounded-xl border-2 border-cranberry-deep bg-berry-100 px-3 py-2 text-sm font-bold text-cranberry-deep">
              {formError}
            </p>
          )}
          <div className="flex items-center justify-between gap-4">
            <p role="status" aria-atomic="true" className="flex min-h-11 min-w-0 items-center gap-2 text-sm">
              {pending ? "Saving…" : justSaved && !dirty ? (
                <span className="inline-flex items-center gap-1.5 font-bold text-evergreen">
                  <PencilCheck /> Saved
                </span>
              ) : dirty ? (
                <span className="font-bold text-gold-700">Unsaved changes</span>
              ) : (
                <span className="text-ink-500">All changes saved</span>
              )}
            </p>
            <Button type="submit" variant="primary" aria-busy={pending} aria-disabled={pending || !dirty} className="min-w-32 aria-disabled:opacity-65">
              {pending ? "Saving…" : formError ? "Retry save" : "Save profile"}
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}

/** Both the ink and pencil follow the same two line segments. */
function PencilCheck() {
  return (
    <svg viewBox="0 -8 64 44" width="64" height="44" aria-hidden="true" focusable="false">
      <path className="wishlist-check-ink" d="M4 19 L11 26 L28 9" pathLength="1"
        fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g className="wishlist-check-pencil" transform="translate(28 9)">
        <image href="/art/Pencil.webp" width="32" height="14.25" transform="rotate(-45)" />
      </g>
    </svg>
  );
}
