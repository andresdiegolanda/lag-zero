/* English recall exercises and glossary adapted from the Prumathe Kafka course. */
window.RECALL = {
  "quiz": {
    "event-log": [
      {
        "question": "What happens to a record after a consumer reads it?",
        "options": [
          "It is deleted immediately",
          "It stays until the cleanup policy removes it",
          "It moves to another topic"
        ],
        "correct": 1,
        "explanation": "The broker cleans data according to retention and compaction policies, independently of an ordinary consumer reading it."
      },
      {
        "question": "Which of these names is an event, in the sense this lesson uses?",
        "options": [
          "OrderPlaced",
          "ShipOrder",
          "GetOrderStatus"
        ],
        "correct": 0,
        "explanation": "An event states a fact in the past tense. ShipOrder is a command; GetOrderStatus is a query."
      },
      {
        "question": "A new consumer group starts reading a topic from the beginning. What can it see?",
        "options": [
          "Only the records still retained; what retention removed is gone",
          "Every record ever written to the topic",
          "Only the records written after the group was created"
        ],
        "correct": 0,
        "explanation": "Replay reaches back to the earliest retained offset, not to the first record ever written."
      }
    ],
    "keys-order": [
      {
        "question": "You add partitions. What happens to existing records?",
        "options": [
          "They are automatically rehashed",
          "They stay in their original partitions",
          "They lose their offsets"
        ],
        "correct": 1,
        "explanation": "Only subsequent partition choices use the new count. Old data does not move to preserve key ordering for you."
      },
      {
        "question": "Two records with the same key, the same partition count and the same partitioner. Where do they go?",
        "options": [
          "To the same partition",
          "To consecutive partitions, round-robin",
          "To whichever partition has fewer records"
        ],
        "correct": 0,
        "explanation": "Same key bytes, same count, same hash, same modulo. The partitioner does not look at load."
      },
      {
        "question": "You want all the events of one order to stay ordered, and you also want to spread load. Which key?",
        "options": [
          "The order ID: the smallest entity whose events need ordering",
          "The store ID: it groups more events together",
          "A null key: the client spreads it best"
        ],
        "correct": 0,
        "explanation": "A larger entity concentrates load on one partition; a null key gives up ordering altogether."
      }
    ],
    "producer": [
      {
        "question": "send() returned without an immediate error. What does that guarantee?",
        "options": [
          "The record is already replicated",
          "The consumer processed it",
          "Only that the asynchronous send was accepted; inspect completion"
        ],
        "correct": 2,
        "explanation": "The returned future or callback carries the broker result. Buffering is not durable delivery."
      },
      {
        "question": "Which two settings decide how full a batch gets before it is sent?",
        "options": [
          "batch.size and linger.ms",
          "acks and retries",
          "max.poll.records and fetch.min.bytes"
        ],
        "correct": 0,
        "explanation": "batch.size bounds the bytes per batch; linger.ms is how long the producer waits for more records. The other pairs belong to acknowledgment and to the consumer."
      },
      {
        "question": "A send fails after delivery.timeout.ms. What do you know about that record?",
        "options": [
          "The outcome is uncertain: it may or may not have reached Kafka",
          "It was certainly not written",
          "It was written exactly once, so a retry would duplicate it"
        ],
        "correct": 0,
        "explanation": "A timeout is the absence of an answer, not a negative answer. The retry strategy has to live with duplicates."
      }
    ],
    "offsets": [
      {
        "question": "You processed offsets 0, 1 and 2. What offset should you commit?",
        "options": [
          "2",
          "3",
          "Either 2 or 3; both resume correctly"
        ],
        "correct": 1,
        "explanation": "A committed offset identifies the next record to resume from. Committing 2 would replay record 2."
      },
      {
        "question": "What does lag measure for an ordinary consumer group?",
        "options": [
          "The distance in offsets between the log end and the committed position",
          "The seconds since the last commit",
          "The exact number of unprocessed business events"
        ],
        "correct": 0,
        "explanation": "Lag counts offsets, and offsets can have gaps from compaction or transaction markers. It is not time and not business completion."
      },
      {
        "question": "A group has valid committed offsets and auto.offset.reset=earliest. On restart it...",
        "options": [
          "Resumes from the committed offset; earliest applies only without a valid bookmark",
          "Starts again from offset 0",
          "Skips to the latest offset"
        ],
        "correct": 0,
        "explanation": "The reset policy answers \"where do I start when there is no bookmark\". A valid bookmark wins."
      }
    ],
    "rebalances": [
      {
        "question": "A consumer processes one batch for too long. What can happen?",
        "options": [
          "Kafka adds partitions automatically",
          "Its assignment can be revoked",
          "Its records are deleted"
        ],
        "correct": 1,
        "explanation": "Exceeding max.poll.interval.ms can remove a member from active ownership. Work and offset commits must account for that."
      },
      {
        "question": "Who tracks membership and triggers a rebalance for a consumer group?",
        "options": [
          "The group coordinator, a broker",
          "The producer that writes the topic",
          "The consumer with the lowest member ID"
        ],
        "correct": 0,
        "explanation": "Each group has a coordinator broker. Members heartbeat to it and it drives reassignment."
      },
      {
        "question": "The lab sets group.protocol=classic. What does the newer protocol (group.protocol=consumer) change?",
        "options": [
          "Assignment moves to the server side; clients opt in explicitly",
          "Several members of one group can share a partition",
          "Offsets stop being committed to Kafka"
        ],
        "correct": 0,
        "explanation": "The server-side protocol reduces disruptive rebalances. Sharing a partition is what share groups do, a different model."
      }
    ],
    "durability": [
      {
        "question": "ISR has one member, min ISR is 2, acks=all. What happens?",
        "options": [
          "The write succeeds on one copy",
          "The write is rejected or retries until timeout",
          "The write succeeds as soon as the leader has it"
        ],
        "correct": 1,
        "explanation": "The current ISR cannot meet the configured minimum. The producer must handle the error."
      },
      {
        "question": "acks=1, min.insync.replicas=2 and the ISR has one member. What happens to the write?",
        "options": [
          "It is accepted: with acks=1 only the leader has to acknowledge",
          "It is rejected with NotEnoughReplicas",
          "It waits until a second replica joins the ISR"
        ],
        "correct": 0,
        "explanation": "min.insync.replicas is enforced for acks=all writes. With acks=1 the setting does not protect the write."
      },
      {
        "question": "What does a successful acks=all acknowledgment tell you?",
        "options": [
          "The required in-sync replicas stored the record",
          "A consumer processed the record",
          "The record can never be lost, whatever happens"
        ],
        "correct": 0,
        "explanation": "It is a storage guarantee bounded by the ISR and the minimum you configured. Not a business receipt, not an absolute."
      }
    ],
    "compaction": [
      {
        "question": "Which value represents a tombstone?",
        "options": [
          "The JSON text {\"deleted\":true}",
          "A null value with a non-null key",
          "An empty string on any key"
        ],
        "correct": 1,
        "explanation": "Null is a protocol-level missing value, not a JSON string or a conventional deleted field."
      },
      {
        "question": "When does compaction remove an older value for a key?",
        "options": [
          "Asynchronously, when the cleaner runs over closed segments",
          "At write time, as soon as the newer value arrives",
          "When a consumer reads past it"
        ],
        "correct": 0,
        "explanation": "Compaction is cleanup, not an upsert. Until it runs, a reader applying the log in order still gets the right table."
      },
      {
        "question": "cleanup.policy=compact,delete. Can the latest value of a key disappear?",
        "options": [
          "Yes: retention can delete segments, including a key’s latest value",
          "No: compaction always preserves the latest value",
          "Only if that value is a tombstone"
        ],
        "correct": 0,
        "explanation": "With both policies, time or size retention still applies to segments. Compaction alone keeps the latest value; the combination does not promise it."
      }
    ],
    "delivery": [
      {
        "question": "An effect succeeds, then the process crashes before committing. What is the risk?",
        "options": [
          "The input may be processed again",
          "Kafka deletes the input",
          "The broker rolls back the external effect"
        ],
        "correct": 0,
        "explanation": "The durable bookmark still points before that record. The external effect is outside Kafka’s offset transaction."
      },
      {
        "question": "The application commits the offset and then crashes before applying the effect. The restart...",
        "options": [
          "Skips that record: at-most-once",
          "Repeats the effect: at-least-once",
          "Blocks until the effect is confirmed"
        ],
        "correct": 0,
        "explanation": "The bookmark already points past the record, so nobody comes back for it. Committing first trades duplicates for loss."
      },
      {
        "question": "Why is a dead-letter topic not a complete answer to poison events?",
        "options": [
          "Routing around an event can break per-entity ordering, and the topic needs an owner and a replay procedure",
          "Kafka cannot write to two topics from one application",
          "Dead-letter topics are not retained"
        ],
        "correct": 0,
        "explanation": "The mechanism is easy; the policy is the work: what to skip, who looks, how it comes back."
      }
    ],
    "transactions": [
      {
        "question": "What can a Kafka transaction atomically include?",
        "options": [
          "Kafka output records and consumer offsets",
          "Any external payment automatically",
          "All HTTP calls in the application"
        ],
        "correct": 0,
        "explanation": "External effects require a separate coordination pattern. Kafka’s atomic boundary covers Kafka records and transactional offset commits."
      },
      {
        "question": "A read_committed consumer reaches an open transaction. What does it see?",
        "options": [
          "It stops at the last stable offset until the transaction commits or aborts",
          "The uncommitted records, flagged as pending",
          "Only the aborted records"
        ],
        "correct": 0,
        "explanation": "That waiting is why read_committed can show more apparent lag and latency than read_uncommitted."
      },
      {
        "question": "What does a stable transactional.id give you across restarts?",
        "options": [
          "Fencing: an older instance with the same ID is rejected",
          "Automatic deduplication of business requests",
          "Exactly-once delivery to any external system"
        ],
        "correct": 0,
        "explanation": "Fencing protects the Kafka boundary from a zombie writer. Business deduplication and external effects remain your design."
      }
    ],
    "schemas": [
      {
        "question": "Backward compatibility asks whether…",
        "options": [
          "The old reader can read new data",
          "The new reader can read old data",
          "The broker can parse JSON"
        ],
        "correct": 1,
        "explanation": "Backward: new reader, old writer data. The lab uses Avro’s compatibility checker directly so no registry account is needed."
      },
      {
        "question": "You add a field with a default to an Avro record. Can the new reader read old data?",
        "options": [
          "Yes: the default fills the missing field, so the change is backward compatible",
          "No: any new field breaks compatibility",
          "Only if the registry is in FORWARD mode"
        ],
        "correct": 0,
        "explanation": "That is the classic safe evolution. Removing the default, or changing a type, is where it breaks."
      },
      {
        "question": "You produce bytes that do not match the schema straight to a topic. What does the broker do?",
        "options": [
          "It stores them: enforcement lives in serializers, consumers and governance",
          "It rejects them with a schema error",
          "It converts them to the registered schema"
        ],
        "correct": 0,
        "explanation": "The broker stores bytes. A registry and validating serializers are ecosystem components, not the broker."
      }
    ],
    "connect": [
      {
        "question": "The connector status is RUNNING. Is the pipeline healthy?",
        "options": [
          "Always",
          "Not necessarily; inspect tasks and data progress",
          "Only if there is one worker"
        ],
        "correct": 1,
        "explanation": "Connector lifecycle and task execution have separate status. Real data progress is the end-to-end check."
      },
      {
        "question": "Where does a distributed Connect cluster keep connector configurations and source progress?",
        "options": [
          "In internal Kafka topics",
          "In a local file on each worker",
          "In the consumer group of the sink"
        ],
        "correct": 0,
        "explanation": "Standalone mode uses local files, which is what this lab runs. Distributed Connect workers coordinate through Kafka itself."
      },
      {
        "question": "What does a converter do?",
        "options": [
          "Translates between Connect’s data representation and Kafka bytes",
          "Splits a connector into tasks",
          "Reads lines from the source file"
        ],
        "correct": 0,
        "explanation": "Connector, task and converter are three roles. Mixing them up is the usual source of debugging confusion."
      }
    ],
    "cdc-outbox": [
      {
        "question": "What must be in one database transaction for an outbox?",
        "options": [
          "The business change and the outbox row",
          "Every downstream consumer",
          "The Kafka broker’s entire log"
        ],
        "correct": 0,
        "explanation": "The database commits both rows together. Publication is a separate, retryable stage that can produce duplicates."
      },
      {
        "question": "Why does writing a row and then publishing to Kafka need an outbox?",
        "options": [
          "A crash between the two writes loses the event or the row; the outbox makes creation atomic",
          "Kafka cannot be called from a database transaction",
          "To make publishing faster"
        ],
        "correct": 0,
        "explanation": "The dual-write gap is a crash window. The outbox closes it by making the event a row in the same transaction."
      },
      {
        "question": "The relay crashed after Kafka acknowledged and before marking the row sent. What happens next?",
        "options": [
          "The retry publishes the event again; consumers deduplicate by event ID",
          "Kafka deletes the first copy",
          "The database rolls back the order"
        ],
        "correct": 0,
        "explanation": "An outbox solves atomic creation; delivery is still at-least-once and needs a policy on the reading side."
      }
    ],
    "streams": [
      {
        "question": "How does a stateful Streams task recover lost local state?",
        "options": [
          "From its changelog, when configured for logging",
          "From the input topic, by reprocessing everything from offset 0",
          "It cannot recover"
        ],
        "correct": 0,
        "explanation": "Changelog topics back the state store. Restore time depends on retained state size and available resources."
      },
      {
        "question": "Where does Kafka Streams run?",
        "options": [
          "Inside your application process, as a library",
          "As a separate service on the broker",
          "Inside Kafka Connect workers"
        ],
        "correct": 0,
        "explanation": "No cluster to install: the topology, its tasks and their local stores live in your JVM."
      },
      {
        "question": "You change the key before groupByKey. What may the topology need?",
        "options": [
          "A repartition topic",
          "A second application.id",
          "A larger replication factor"
        ],
        "correct": 0,
        "explanation": "Grouping needs records with the same key on the same partition; a key change breaks that, so Streams reshuffles through Kafka."
      }
    ],
    "time-windows": [
      {
        "question": "Does waiting one real minute necessarily advance Kafka Streams stream time?",
        "options": [
          "Yes, it uses the wall clock",
          "No, event timestamps advance stream time",
          "Only if the consumer keeps polling"
        ],
        "correct": 1,
        "explanation": "Event-time operations progress with observed record timestamps. Wall-clock punctuation is a separate mechanism."
      },
      {
        "question": "Window [0, 10 s) with 5 s grace. Stream time is 12 s and a record with t = 4 s arrives.",
        "options": [
          "It is accepted and updates the window",
          "It is dropped as late",
          "It opens a new window"
        ],
        "correct": 0,
        "explanation": "The window closes at 10 + 5 = 15 s of stream time. At 12 s it is still open."
      },
      {
        "question": "A stream-stream join needs...",
        "options": [
          "Matching keys within a time window, with co-partitioned inputs",
          "Only matching keys, at any time",
          "A table on one of the two sides"
        ],
        "correct": 0,
        "explanation": "Without a window the state to hold is unbounded. Without co-partitioning the matching records may never meet in the same task."
      }
    ],
    "security": [
      {
        "question": "A client is authenticated. Does that guarantee it can write any topic?",
        "options": [
          "Yes",
          "No; authorization is a separate check",
          "Only for topics it has already read from"
        ],
        "correct": 1,
        "explanation": "A valid identity still needs permission for each requested resource and operation."
      },
      {
        "question": "What does SASL/PLAIN on a plaintext listener give you, and what does it not?",
        "options": [
          "Authentication, but no confidentiality: credentials travel unencrypted",
          "Both authentication and encryption",
          "Authorization for every topic"
        ],
        "correct": 0,
        "explanation": "Who you are, what you may do and who can read the wire are three separate questions. Only TLS answers the third."
      },
      {
        "question": "A principal has READ on a topic and no WRITE. It tries to produce.",
        "options": [
          "TopicAuthorizationException",
          "The write succeeds: READ implies WRITE",
          "The broker creates the missing ACL automatically"
        ],
        "correct": 0,
        "explanation": "Permissions are per operation and resource. In this lab the client also turns off idempotence so the denial shows at the topic check."
      }
    ],
    "operations": [
      {
        "question": "Lag grows on one partition while other partitions are idle. First suspect?",
        "options": [
          "Skewed keys or a partition-specific bottleneck",
          "Not enough consumer groups",
          "The replication factor is too low"
        ],
        "correct": 0,
        "explanation": "Partition-level evidence matters. More idle consumers cannot split ownership of one ordinary-group partition."
      },
      {
        "question": "Which question is the better starting point for an alert?",
        "options": [
          "Did this order arrive within our target?",
          "Is the consumer process running?",
          "Is the broker log quiet?"
        ],
        "correct": 0,
        "explanation": "Start from what the user sees, then use metrics and logs to explain it. A running process delivers nothing by itself."
      },
      {
        "question": "Lag grows on every partition and the consumer waits on a slow database. Adding consumers will...",
        "options": [
          "Not help: the constrained resource is the database",
          "Drain the backlog proportionally",
          "Reduce the lag on the busiest partition"
        ],
        "correct": 0,
        "explanation": "Find the constraint before scaling. More consumers waiting on the same dependency wait together."
      }
    ]
  },
  "glossary": [
    [
      "Event",
      "A fact that happened, with identity and context."
    ],
    [
      "Producer",
      "A client that writes records to Kafka."
    ],
    [
      "Consumer",
      "A client that reads records from Kafka."
    ],
    [
      "Broker",
      "A Kafka server storing partition replicas and serving clients."
    ],
    [
      "Topic",
      "A named stream divided into partitions."
    ],
    [
      "Partition",
      "An ordered log; the boundary of ordering and ordinary group assignment."
    ],
    [
      "Offset",
      "A position within a partition. It is not a global event ID."
    ],
    [
      "Key",
      "Serialized bytes used for routing and keyed state; not a uniqueness constraint."
    ],
    [
      "Value",
      "The record payload, stored as bytes. It may be null."
    ],
    [
      "Header",
      "An optional metadata key/value pair attached to a record."
    ],
    [
      "Serializer",
      "Converts application objects into bytes."
    ],
    [
      "Consumer group",
      "A logical subscriber whose members divide partition assignments."
    ],
    [
      "Committed offset",
      "The durable next position from which a group can resume."
    ],
    [
      "Lag",
      "Distance between a log end and a group checkpoint; not necessarily elapsed time or record count."
    ],
    [
      "Rebalance",
      "A redistribution of partition assignments among group members."
    ],
    [
      "Coordinator",
      "The broker responsible for a group’s coordination."
    ],
    [
      "Leader",
      "The replica that handles writes for a partition."
    ],
    [
      "Follower",
      "A replica that fetches the leader’s log."
    ],
    [
      "ISR",
      "In-sync replicas: the replicas considered caught up with the leader."
    ],
    [
      "Replication factor",
      "The number of assigned copies of each partition."
    ],
    [
      "High watermark",
      "The exclusive upper bound of the replicated committed log region visible to ordinary consumers."
    ],
    [
      "Last stable offset",
      "The read_committed visibility boundary before unresolved transactions."
    ],
    [
      "acks",
      "Producer setting controlling the broker acknowledgment requirement."
    ],
    [
      "Minimum ISR",
      "The minimum in-sync replica count required for acks=all writes."
    ],
    [
      "KRaft",
      "Kafka’s consensus-based metadata management."
    ],
    [
      "Quorum",
      "A voting majority used to make metadata progress safely."
    ],
    [
      "Retention",
      "The policy limiting how long or how much log data is kept."
    ],
    [
      "Segment",
      "A log file unit used for append, rolling and cleanup."
    ],
    [
      "Compaction",
      "Asynchronous removal of superseded keyed records while preserving surviving offsets."
    ],
    [
      "Tombstone",
      "A keyed record with null value that represents deletion in a compacted log."
    ],
    [
      "At least once",
      "Processing can repeat after failures; duplicate effects need handling."
    ],
    [
      "Idempotence",
      "Repeating an operation has the same effect; producer retry idempotence has a specific protocol scope."
    ],
    [
      "Transaction",
      "An atomic unit that can contain Kafka writes and consumer offset commits."
    ],
    [
      "Fencing",
      "Prevents an obsolete transactional producer from acting under a reused transactional identity."
    ],
    [
      "Schema",
      "A contract defining the structure and interpretation of data."
    ],
    [
      "Backward compatibility",
      "A new reader can read data written with an older schema."
    ],
    [
      "Connector",
      "A definition of an integration, executed by Connect tasks."
    ],
    [
      "CDC",
      "Change data capture: obtaining database changes for downstream processing."
    ],
    [
      "Outbox",
      "An event row committed atomically with a business change, then relayed."
    ],
    [
      "KStream",
      "A sequence of events in a Kafka Streams topology."
    ],
    [
      "KTable",
      "A keyed stream interpreted as updates to a table."
    ],
    [
      "Changelog",
      "A Kafka log that backs recoverable local state."
    ],
    [
      "Grace",
      "The allowed lateness after a window end, relative to stream time."
    ],
    [
      "ACL",
      "A rule granting or denying a principal an operation on a resource."
    ],
    [
      "RPO / RTO",
      "Tolerable data loss / tolerable recovery duration."
    ]
  ]
};
