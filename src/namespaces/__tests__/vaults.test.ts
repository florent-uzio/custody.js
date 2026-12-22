import { describe, expect, it, vi } from "vitest"

import { createFakeTransport } from "../../testing/fake-transport.js"
import { createVaults } from "../vaults.js"

describe("vaults.importPreparedOperations", () => {
  it("sends each file as a `files` part with a filename", async () => {
    const transport = createFakeTransport()

    await createVaults(transport).importPreparedOperations({ files: ["first", "second"] })

    const body = vi.mocked(transport.post).mock.calls[0]![1]
    expect(body).toBeInstanceOf(FormData)

    const form = body as FormData
    expect([...form.keys()]).toEqual(["files", "files"])

    const parts = form.getAll("files") as File[]
    expect(parts.map((part) => part.name)).toEqual(["import-0.dat", "import-1.dat"])
    await expect(Promise.all(parts.map((part) => part.text()))).resolves.toEqual([
      "first",
      "second",
    ])
  })
})

describe("vaults.exportPreparedOperations", () => {
  it("asks for the export file as received", async () => {
    const transport = createFakeTransport()

    await createVaults(transport).exportPreparedOperations({ vaultId: "v" })

    expect(transport.get).toHaveBeenCalledWith(expect.anything(), { vaultId: "v" }, undefined, {
      rawResponse: true,
    })
  })
})
