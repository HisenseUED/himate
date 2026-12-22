import assert from "node:assert/strict"
import test from "node:test"
import {
  BACK_STATE, HOST_BACK, KEYBOARD, KEY_INPUT, TAB_BAR, THEME,
  isHostBridgeMessage, reportBackState, reportKeyboard, reportTabBar,
} from "../../src/preview/host-bridge.ts"

test("宿主和 iframe 使用相同的同源 host 协议，独立网页不向外发送", () => {
  const origin = "https://preview.example"
  const sent: unknown[] = []
  const parent = { postMessage: (data: unknown, target: string) => sent.push([data, target]) }
  const embedded = { location: { origin }, parent }
  Object.assign(globalThis, { window: embedded, document: { documentElement: { toggleAttribute() {} } } })
  try {
    const messages = [HOST_BACK, BACK_STATE, THEME, TAB_BAR, KEYBOARD, KEY_INPUT]
    assert.deepEqual(messages, ["host:host-back", "host:back-state", "host:theme", "host:tab-bar", "host:keyboard", "host:key-input"])
    for (const type of messages) {
      assert.ok(isHostBridgeMessage(new MessageEvent("message", { origin, data: { type } })))
      assert.ok(!isHostBridgeMessage(new MessageEvent("message", { origin: "https://other.example", data: { type } })))
    }
    assert.ok(!isHostBridgeMessage(new MessageEvent("message", { origin, data: { type: "host:unknown" } })))
    reportBackState(true)
    reportTabBar(false)
    reportKeyboard(true)
    assert.deepEqual(sent, [
      [{ type: BACK_STATE, canGoBack: true }, origin],
      [{ type: TAB_BAR, visible: false }, origin],
      [{ type: KEYBOARD, open: true }, origin],
    ])
    Object.assign(embedded, { parent: embedded })
    reportBackState(false)
    reportTabBar(true)
    reportKeyboard(false)
    assert.equal(sent.length, 3)
  } finally {
    Reflect.deleteProperty(globalThis, "window")
    Reflect.deleteProperty(globalThis, "document")
  }
})
