export const cases = [
  {
    title: "What if someone requests the same refund twice?",
    paragraphs: [
      "Suppose a refund goes through, but the page times out. The customer tries again. I’d want to know whether that second click can move money a second time.",
      "I’d trace the order ID, request key and payment provider’s reference, then repeat the request while the first one is still in progress. I’d also drop the response after the provider accepts the refund and replay the callback.",
      "I’d expect one ledger entry and one refund at the provider. The service should reuse the same key for a retry, reject a changed amount under that key and reconcile an uncertain result before trying again.",
      "There’s a catch. Two partial refunds on one order can be legitimate. I’d test that separately so the fix doesn’t block the second one.",
    ],
  },
  {
    title: "Would I hold a release over a lost shopping cart?",
    paragraphs: [
      "Yes, if I could reproduce this scenario on the release candidate. A customer whose card is declined would have to rebuild the entire order to try another card.",
      "I’d use the same basket and a sandbox card on the previous build and the candidate. I’d share a short recording with the release owner and check when the cart is cleared relative to the payment response.",
      "If the app clears it as soon as the customer clicks Pay, I’d ask the team to wait for payment confirmation. Then I’d test a decline, a cancellation and a timeout, followed by a successful retry.",
      "I’d recommend releasing once the basket survives each failed attempt and the successful retry creates exactly one order. Until then, I’d keep the previous build available.",
    ],
  },
  {
    title: "The API says paid. Why does the balance still show an amount due?",
    paragraphs: [
      "A support agent could ask a customer to pay twice. Before reporting a calculation bug, I’d check which database the balance comes from and when it was last updated.",
      "With a known order in a test environment, I’d follow its correlation ID from the API to the transaction on the primary database. I’d compare that commit time with the reporting replica’s last update.",
      "I’d sum the signed ledger entries for the order in minor units, grouping by currency. I’d repeat the comparison for a pending payment, a settled one and a reversal.",
      "If the figures still disagree after the agreed replication window, I’d include the timestamps, amounts and event order in the bug report. That gives the developer a way to distinguish delayed data from a missing entry.",
    ],
  },
  {
    title: "Which parts of a test framework should be shared?",
    paragraphs: [
      "In the Java demo, the API tests create bookings while Selenium runs a checkout. If either test closes a session the other one needs, I can’t trust a failure from a parallel run.",
      "The suites share configuration and reporting. Each browser thread has its own driver, and the API client builds a fresh request specification for each call. Before deleting a booking, the test checks that it owns the record.",
      "On one Android run, Appium couldn’t find Views, so I made it scroll through the list. When another run timed out, the log showed just one line of text on the screen. It said “Pixel Launcher isn't responding.”",
      "I let the test choose Wait only on that specific launcher dialog. If the demo app itself freezes, I want to see the failure. The test still has to open Views and find both Animation and Buttons.",
    ],
  },
];
