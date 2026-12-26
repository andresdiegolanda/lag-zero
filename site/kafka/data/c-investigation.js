window.INVESTIGATION = [
  {
    symptom:'The bank posted two charges for sale E77.',
    evidence:[['Delivery trail','Two Kafka offsets carry the same sale ID. Both requests reached the bank.'],['Consumer position','The group is caught up and committed after its writes.'],['Seat history','One genuine transition to sold was recorded for B12.']],
    decisions:[
      ['Reverse the extra charge under the settlement procedure, then enforce a unique event key with the bank effect.','The two offsets identify one business sale. Reconcile the existing duplicate and make its replay safe.'],
      ['Switch the consumer to read_committed and replay both offsets.','Both records are valid committed writes. Isolation still exposes both deliveries.'],
      ['Suppress every later event for seat B12.','That would also suppress legitimate refunds and future sales. The deduplication key needs to identify the event.']
    ],answer:0
  },
  {
    symptom:'The archive is one refund short after a rolling upgrade.',
    evidence:[['Connect worker status','The connector is RUNNING. Task 2 is FAILED in the value converter.'],['Payload trace','The producer wrote a new wire format at tickets/2/19. The old converter expects plain JSON.'],['Destination receipt','The refund event ID is absent in both the archive and quarantine.']],
    decisions:[
      ['Increase the number of tasks and resume every sink.','Another Connect worker using the same converter encounters the same retained bytes.'],
      ['Deploy a reader for both retained formats, recover the affected work and check the missing ID at the destination.','The error happened before the sink could apply the record. A narrow replay plus ID reconciliation verifies recovery.'],
      ['Advance the affected offset and close the incident once lag is zero.','Skipping the offset would preserve the missing refund. Prove a durable outcome first.']
    ],answer:1
  },
  {
    symptom:'The venue scoreboard is stale on one task.',
    evidence:[['Task state','A replacement task is RESTORING after losing its local state directory.'],['Changelog samples','Restore position moved from 300 to 740 to 1190 over three samples. End position is 1250.'],['Input contract','The application ID, state store name and key Serde match the previous release.']],
    decisions:[
      ['Deploy with a new application ID to clear the chart.','That creates independent progress and internal resources. It does not repair the current restoration.'],
      ['Delete the changelog once its restore position passes 1000.','This would remove data the restoring store may still need.'],
      ['Let restoration reach its boundary, then process a known sale and verify the venue total.','The snapshots show forward progress. A new sale and its expected aggregate verify recovery beyond process health.']
    ],answer:2
  }
];
