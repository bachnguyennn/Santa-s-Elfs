"use client";

import * as React from "react";
import { Invitation } from "@/components/workshop/invitation";
import { CreateGroupWizard } from "./create-group-wizard";

export function WorkshopDesk() {
  const [draft, setDraft] = React.useState({ name: "", organizerName: "", step: 0 });

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 pt-8 sm:px-8 lg:grid-cols-[minmax(0,35rem)_minmax(0,1fr)] lg:gap-14">
      {/* Phones: the invitation first, small, so the mirrored name stays in view while typing. */}
      <Invitation name={draft.name} settleKey={draft.step} compact className="relative z-10 lg:hidden" />
      <div className="relative">
        <CreateGroupWizard onDraft={setDraft} />
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-8 z-10">
          <Invitation name={draft.name} organizer={draft.organizerName} settleKey={draft.step} className="max-w-sm" />
        </div>
      </div>
    </div>
  );
}
