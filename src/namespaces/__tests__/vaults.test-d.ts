import { describe, expectTypeOf, it } from "vitest"

import type { createVaults } from "../vaults.js"

describe("vaults.exportPreparedOperations", () => {
  it("resolves to the export file's text", () => {
    expectTypeOf<
      ReturnType<ReturnType<typeof createVaults>["exportPreparedOperations"]>
    >().toEqualTypeOf<Promise<string>>()
  })
})
