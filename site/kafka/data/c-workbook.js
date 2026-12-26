window.WORKBOOK = {
  kits: {
    log: ['Read three records from one partition','docker compose exec -T broker bash /study/evidence.sh log','Offsets 0 and 1 belong to the same seat, in held then sold order. The third record has another key.'],
    routing: ['Inspect key placement','docker compose exec -T broker bash /study/evidence.sh routing','Both seat-7 records show one partition. A different key can hash to the same partition. The assertion allows such collisions.'],
    groups: ['Read the same sales twice','docker compose exec -T broker bash /study/evidence.sh groups','The ledger group reaches next offset 3. A fresh audit group still reads held, sold and released.'],
    lag: ['Measure committed lag','docker compose exec -T broker bash /study/evidence.sh lag','One inactive group has committed 3. After two new sales its log end is 5, so the describe command reports lag 2.'],
    connect: ['Follow a record through source and sink','docker compose exec -T broker bash /study/evidence.sh connect','A standalone Connect worker imports two lines from its input file. A Kafka consumer receives both values and the sink file exactly matches the source file.'],
    durability: ['Lose and recover a follower','node durability.mjs','The two-replica topic advances to 1. Its ISR shrinks to one and acks=all cannot advance the log. The follower rejoins and the next sale advances the end to 2. This drill stops its own follower.'],
    batches: ['Compare real producer batches','mvn -Dtest=BatchingIT test','Two runs acknowledge 400 distinct offsets each. Compare records-per-request-avg, batch-size-avg and compression-rate-avg. The measured values depend on the machine.'],
    security: ['Separate identity from group access','docker compose up -d --wait secured\ndocker compose exec -T secured bash /study/security.sh','A SASL-authenticated usher has topic READ but cannot use the chosen group. Grant group READ and the same client receives B12-issued. The dedicated loopback-only broker uses SASL/PLAIN without TLS to isolate the permission decision.'],
    streams: ['Test the counting topology','mvn -Dtest=TicketTotalsTest test','The held event produces nothing. The three sold events produce North 1, South 1 and North 2 (lowercase keys in the test). The final north state is 2.'],
    windows: ['Cross a window deadline','mvn -Dtest=ClosingTimeTest test','A late sale still inside grace changes the north count to 2. A later arrival for the same window produces no output after stream time closes it.'],
    schema: ['Decode an old ticket','mvn -Dtest=LegacyTicketTest test','A new Avro reader supplies discount=0 for old bytes. A reader requiring the missing field without a default raises AvroTypeException.'],
    atomic: ['Read one committed receipt','mvn -Dtest=BrokerIT test','The test creates two topics using Admin, aborts one receipt, then commits the issued receipt and the input offset together. A fresh committed reader sees issued and a restarted consumer sees the saved next position.'],
    ledger: ['Reconcile a short incident trace','node reconcile.mjs','On the supplied local fixture the naive total is 12800 cents. Applying each event ID once yields 6400. A tombstone removes C10, leaving B12 occupied. This exercise runs local code over a fixture.']
  },
  activities: {log:'log',keys:'routing',replicas:'durability',replay:'ledger',producer:'batches',groups:'groups',commits:'lag',transactions:'atomic',schemas:'schema',deployment:'security',streams:'streams',windows:'windows',connect:'connect',cdc:'ledger',tests:'streams',metrics:'lag',incident:'ledger'},
  objectives: [
    ['Identify records and preserve order','log','keys'],['Design an event history and a current-state view','keys','replay'],
    ['Choose partition and retention settings','keys','replay'],['Reason about replication and acknowledgements','replicas','producer'],
    ['Choose a batch and compression policy','producer','metrics'],['Publish and consume using client APIs','producer','groups'],
    ['Connect a secured client','deployment'],['Use Admin results and deploy clients','deployment','groups'],
    ['Tune client behavior under load','producer','groups'],['Manage serialization across versions','schemas'],
    ['Implement replay-safe processing guarantees','commits','transactions'],['Build a stateful streaming application','streams','windows'],
    ['Configure and deploy a connector','connect'],['Explain source, sink and CDC recovery','connect','cdc'],
    ['Test client applications and recovery','tests','transactions'],['Use command-line tools to inspect actual state','log','metrics'],
    ['Monitor application behavior','metrics'],['Troubleshoot a cross-system failure','incident']
  ],
  extraQuiz: [
    {question:'Which environment can verify a coordinator moves ownership between two consumers?',options:['A topology driver with two input topics','A live broker with real group members','A serialization unit test'],correct:1,explanation:'Membership and assignment require a group coordinator. A brokerless driver can exercise the topology logic.'},
    {question:'Your topology should discard a held seat. Which assertion catches accidental output?',options:['The JVM exits','The topology has a source topic and an output topic','The output topic is empty after that input'],correct:2,explanation:'The absence of output is part of the business contract. Assert it before feeding a sale.'},
    {question:'Which fixture exercises backward compatibility during replay?',options:['Old writer bytes decoded by the proposed reader','New writer bytes decoded by the proposed reader','A topic with an empty value'],correct:0,explanation:'The replay path pairs retained writer versions with the deployed reader. Also assert field meaning and units.'}
  ],
  udemy: [
    ['Muhammad Naeem · video course','https://www.udemy.com/course/confluent-certified-developer-for-apache-kafka-2026/learn/','Pair sections 1 to 4 with the foundations, client and Streams cases. In section 5, study client security alongside Deployment. Keep ksqlDB and Confluent RBAC for the optional reading.'],
    ['Manuel Müller and colleagues · mixed exams','https://www.udemy.com/course/confluent-certified-apache-kafka-developer-practice-exams/learn/','Use one of the four mixed forms after Form A here. For each uncertain answer record the deciding fact, including when a practice setting differs from the official outline. Keep another form unseen for a final check.'],
    ['Pushkar Mishra · focused and mixed exams','https://www.udemy.com/course/ccdak-practice-exams-2026-confluent-kafka-developer/learn/','Use tests 1 to 5 to revisit architecture, clients, delivery and schemas, Streams, then Connect and observability. Save test 6 for a full mixed sitting. Add the application-testing lab before that attempt.']
  ]
};
