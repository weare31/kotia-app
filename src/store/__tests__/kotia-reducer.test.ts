import assert from "node:assert/strict";
import test from "node:test";
import { INITIAL_KOTIA_STATE } from "../../data/kutahya-seed.ts";
import { computeRewardProgress, kotiaReducer, searchKotia } from "../kotia-reducer.ts";

test("joining a meetup adds attendee and awards reward points", () => {
  const next = kotiaReducer(INITIAL_KOTIA_STATE, {
    type: "TOGGLE_JOIN_MEETUP",
    meetupId: "meetup-cini",
  });
  const cini = next.meetups.find((m) => m.id === "meetup-cini");
  assert.ok(cini);
  assert.equal(cini.isJoined, true);
  assert.ok(cini.attendeeIds.includes(INITIAL_KOTIA_STATE.currentUser.id));
  assert.equal(next.rewardPoints, INITIAL_KOTIA_STATE.rewardPoints + 25);
});

test("creating a meetup inserts into feed, marks joined, and awards +30 points", () => {
  const next = kotiaReducer(INITIAL_KOTIA_STATE, {
    type: "CREATE_MEETUP",
    generatedId: "meetup-test-1",
    payload: {
      title: "Dumlupınar kampüs kahvesi",
      description: "Final haftası molası",
      category: "Kahve",
      dayLabel: "BUGÜN",
      dateKey: "2026-11-30",
      time: "16.00",
      location: "Merkez",
      capacity: 6,
      isPublic: true,
    },
  });
  const created = next.meetups.find((m) => m.id === "meetup-test-1");
  assert.ok(created);
  assert.equal(created.isJoined, true);
  assert.equal(next.rewardPoints, 130);
});

test("redeeming a 100-point perk deducts points and generates coupon code", () => {
  const next = kotiaReducer(INITIAL_KOTIA_STATE, {
    type: "REDEEM_PERK",
    perkId: "perk-konagim",
  });
  const perk = next.perks.find((p) => p.id === "perk-konagim");
  assert.equal(next.rewardPoints, 0);
  assert.ok(perk?.redeemedCode?.startsWith("KOTIA-"));
});

test("cannot redeem a perk when points are insufficient", () => {
  const next = kotiaReducer(INITIAL_KOTIA_STATE, {
    type: "REDEEM_PERK",
    perkId: "perk-cini",
  });
  assert.equal(next.rewardPoints, 100);
  assert.equal(next.perks.find((p) => p.id === "perk-cini")?.redeemedCode, undefined);
});

test("sending a message appends cleanly to thread", () => {
  const next = kotiaReducer(INITIAL_KOTIA_STATE, {
    type: "SEND_MESSAGE",
    threadId: "meetup-kahve",
    text: "10 dakikaya oradayım!",
    time: "17.05 ✓✓",
  });
  const last = next.messages[next.messages.length - 1];
  assert.equal(last.text, "10 dakikaya oradayım!");
  assert.equal(last.isMine, true);
});

test("Turkish locale search finds çini and kahve results cleanly", () => {
  const ciniRes = searchKotia(INITIAL_KOTIA_STATE, "çini");
  assert.ok(ciniRes.meetups.some((m) => m.id === "meetup-cini"));
  assert.ok(ciniRes.places.some((p) => p.id === "place-cini"));
  assert.ok(ciniRes.clubs.some((c) => c.id === "club-cini"));

  const emptyRes = searchKotia(INITIAL_KOTIA_STATE, "xyz_nonexistent_123");
  assert.equal(emptyRes.meetups.length, 0);
  assert.equal(emptyRes.places.length, 0);
  assert.equal(emptyRes.clubs.length, 0);
});

test("computeRewardProgress returns exact tier index and level", () => {
  const p100 = computeRewardProgress(100);
  assert.equal(p100.activeTierIndex, 1);
  assert.equal(p100.levelNumber, 2);

  const p200 = computeRewardProgress(200);
  assert.equal(p200.activeTierIndex, 2);
  assert.equal(p200.levelNumber, 3);
});
