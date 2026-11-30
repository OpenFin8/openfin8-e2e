// SPDX-FileCopyrightText: Copyright Logically Magic Inc. <hello@logicallymagic.com>
// SPDX-FileCopyrightText: Copyright Hamid Jahanzad <Hamid@Jahanzad.com>
// SPDX-FileCopyrightText: Copyright Contributors to the OpenFin8:E2E
// SPDX-License-Identifier: Apache-2.0

// fixtures/observer.ts - the live run narrator.
//
// The narrator lives in the shared engine (one implementation for every suite).
// openfin8 previously had NO observer and ZERO subtitle annotations; importing
// the engine's `test` gives this suite the same narration every other suite has,
// and the subtitle coverage guard now enforces the convention here too.

if (process.env.OPENFIN8_E2E_OVERLAY !== undefined && process.env.E2E_OVERLAY === undefined) {
  process.env.E2E_OVERLAY = process.env.OPENFIN8_E2E_OVERLAY;
}

export { test, expect, logStep, subtitleOf, scenarioIdOf, isPlumbing } from '@sentin8/e2e-engine/observer';
export type { Page, BrowserContext } from '@playwright/test';
