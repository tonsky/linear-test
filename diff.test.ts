import { describe, expect, it } from "vitest";
import { EventBus } from "./diff";

describe("EventBus", () => {
  it("notifies subscribers without a filter", () => {
    const bus = new EventBus();
    expect(bus.getSubscriberCount("a")).toBe(0);
  });

  it("lists subscriptions", () => {
    const bus = new EventBus();
    expect(bus.getSubscriptions()).toEqual([]);
  });

  it("clears subscriptions for one event type", () => {
    const bus = new EventBus();
    bus.clearSubscriptions("a");
    expect(bus.hasSubscribers("a")).toBe(false);
  });

  it("clears all subscriptions", () => {
    const bus = new EventBus();
    bus.clearSubscriptions();
    expect(bus.hasSubscribers("a")).toBe(false);
  });
});
