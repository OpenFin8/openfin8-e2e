// SPDX-FileCopyrightText: Copyright Logically Magic Inc. <hello@logicallymagic.com>
// SPDX-FileCopyrightText: Copyright Hamid Jahanzad <Hamid@Jahanzad.com>
// SPDX-FileCopyrightText: Copyright Contributors to the OpenFin8:E2E
// SPDX-License-Identifier: Apache-2.0

// fixtures/env.ts - the openfin8 suite's tree-root configuration.
//
// The loader lives in the shared engine and resolves the tree root by IDENTITY
// (`SENTIN8_REPO_ROOT` then a cwd walk-up), never by module depth (engine
// DESIGN.md invariant 3). The historical names are kept so the Playwright config
// and testdata import one place.

import { domain, loadTreeEnv, treeRoot as engineTreeRoot } from '@sentin8/e2e-engine/config';

loadTreeEnv();

/** The platform root domain (from SENTIN8_DOMAIN - required). */
export function platformDomain(): string {
  return domain();
}

/** The resolved tree root. */
export function treeRoot(): string {
  return engineTreeRoot();
}
