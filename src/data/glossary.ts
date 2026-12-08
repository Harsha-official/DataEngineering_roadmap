import type { GlossaryTerm } from '../types'

export const glossary: GlossaryTerm[] = [
  {
    term: 'Data Engineering',
    definition:
      'The discipline of designing, building and operating systems that collect, store, transform and serve data reliably for analytics, machine learning and applications.',
    related: ['Data Pipeline', 'ETL', 'Data Warehouse'],
    category: 'Concepts',
  },
  {
    term: 'Data Pipeline',
    definition:
      'An automated sequence of steps that moves data from sources to destinations, including ingestion, validation, transformation and loading.',
    related: ['Orchestration', 'DAG', 'Idempotency'],
    category: 'Concepts',
  },
  {
    term: 'ETL',
    definition:
      'Extract, Transform, Load. Data is transformed before it is loaded into the target system, often on a dedicated processing engine.',
    related: ['ELT', 'Batch Processing'],
    category: 'Concepts',
  },
  {
    term: 'ELT',
    definition:
      'Extract, Load, Transform. Raw data is loaded first and transformed inside the target warehouse or lakehouse, leveraging its compute.',
    related: ['ETL', 'Data Warehouse'],
    category: 'Concepts',
  },
  {
    term: 'Batch Processing',
    definition:
      'Processing data in bounded groups on a schedule, such as a nightly job that handles all events from the previous day.',
    related: ['Stream Processing', 'Scheduling'],
    category: 'Concepts',
  },
  {
    term: 'Stream Processing',
    definition:
      'Processing unbounded data continuously as events arrive, enabling low-latency pipelines and real-time analytics.',
    related: ['Batch Processing', 'Kafka', 'Watermark'],
    category: 'Concepts',
  },
  {
    term: 'Idempotency',
    definition:
      'A property where rerunning an operation produces the same result, making pipelines safe to retry after failures.',
    related: ['Data Pipeline', 'Reliability'],
    category: 'Concepts',
  },
  {
    term: 'Ingestion',
    definition:
      'The process of bringing data from source systems into a data platform, in batch or streaming mode.',
    related: ['CDC', 'Data Pipeline'],
    category: 'Concepts',
  },
  {
    term: 'Data Warehouse',
    definition:
      'A central analytical database optimized for fast SQL queries over modelled, integrated data from many sources.',
    related: ['OLAP', 'Star Schema', 'Snowflake'],
    category: 'Architecture',
  },
  {
    term: 'Data Lake',
    definition:
      'A storage layer that holds raw and processed data at any scale in open formats, typically on object storage with schema-on-read.',
    related: ['Lakehouse', 'S3'],
    category: 'Architecture',
  },
  {
    term: 'Lakehouse',
    definition:
      'An architecture that combines the scalability and openness of a data lake with warehouse features such as ACID transactions and schemas.',
    related: ['Delta Lake', 'Data Lake', 'Data Warehouse'],
    category: 'Architecture',
  },
  {
    term: 'OLTP',
    definition:
      'Online Transaction Processing. Workloads with many small, fast reads and writes, such as an application database.',
    related: ['OLAP', 'RDBMS'],
    category: 'Architecture',
  },
  {
    term: 'OLAP',
    definition:
      'Online Analytical Processing. Workloads with large scans and aggregations used for reporting and analytics.',
    related: ['OLTP', 'Data Warehouse'],
    category: 'Architecture',
  },
  {
    term: 'Star Schema',
    definition:
      'A dimensional model with a central fact table surrounded by denormalized dimension tables, optimized for analytical queries.',
    related: ['Snowflake Schema', 'Fact Table', 'Dimension Table'],
    category: 'Modelling',
  },
  {
    term: 'Snowflake Schema',
    definition:
      'A dimensional model where dimensions are normalized into multiple related tables, reducing redundancy at the cost of more joins.',
    related: ['Star Schema', 'Normalization'],
    category: 'Modelling',
  },
  {
    term: 'Fact Table',
    definition:
      'A table containing quantitative measures and foreign keys to dimensions, usually at a specific grain such as one row per order.',
    related: ['Dimension Table', 'Star Schema'],
    category: 'Modelling',
  },
  {
    term: 'Dimension Table',
    definition:
      'A table that provides descriptive context for facts, such as customers, products, dates or locations.',
    related: ['Fact Table', 'SCD'],
    category: 'Modelling',
  },
  {
    term: 'Slowly Changing Dimension (SCD)',
    definition:
      'A technique for tracking historical changes in dimension attributes. Type 2 keeps full history using version rows and effective dates.',
    related: ['Dimension Table', 'Snapshot'],
    category: 'Modelling',
  },
  {
    term: 'Surrogate Key',
    definition:
      'A system-generated identifier for a dimension or fact row, independent of business keys, often used to link tables reliably.',
    related: ['Primary Key', 'Dimension Table'],
    category: 'Modelling',
  },
  {
    term: 'Partitioning',
    definition:
      'Physically dividing a dataset by a key such as date to enable pruning, parallelism and lower query costs.',
    related: ['Pruning', 'Parquet'],
    category: 'Storage',
  },
  {
    term: 'Parquet',
    definition:
      'A columnar, compressed file format optimized for analytical scans, with embedded schema and predicate pushdown support.',
    related: ['Avro', 'Data Lake'],
    category: 'Storage',
  },
  {
    term: 'Avro',
    definition:
      'A row-based data serialization format with rich schemas and schema evolution, common in streaming pipelines.',
    related: ['Parquet', 'Schema Registry'],
    category: 'Storage',
  },
  {
    term: 'Delta Lake',
    definition:
      'An open table format that adds ACID transactions, schema enforcement, time travel and upserts on top of data lake storage.',
    related: ['Lakehouse', 'ACID', 'Medallion Architecture'],
    category: 'Storage',
  },
  {
    term: 'ACID',
    definition:
      'Atomicity, Consistency, Isolation and Durability. Guarantees that make database transactions reliable even under failures and concurrency.',
    related: ['Delta Lake', 'Transactions'],
    category: 'Storage',
  },
  {
    term: 'Medallion Architecture',
    definition:
      'A layered lakehouse pattern: bronze holds raw data, silver holds cleaned data and gold holds business-ready aggregates.',
    related: ['Delta Lake', 'Lakehouse'],
    category: 'Architecture',
  },
  {
    term: 'DAG',
    definition:
      'Directed Acyclic Graph. A graph of tasks with dependencies and no cycles, used by orchestrators such as Airflow to model workflows.',
    related: ['Orchestration', 'Airflow'],
    category: 'Orchestration',
  },
  {
    term: 'Orchestration',
    definition:
      'Coordinating the execution, scheduling, dependencies, retries and monitoring of data pipeline tasks.',
    related: ['DAG', 'Scheduling'],
    category: 'Orchestration',
  },
  {
    term: 'Backfill',
    definition:
      'Reprocessing historical data after a pipeline change or failure, often by rerunning scheduled runs for past intervals.',
    related: ['Scheduling', 'Idempotency'],
    category: 'Orchestration',
  },
  {
    term: 'Change Data Capture (CDC)',
    definition:
      'Capturing row-level inserts, updates and deletes from a source database so downstream systems can stay in sync efficiently.',
    related: ['Ingestion', 'Stream Processing'],
    category: 'Concepts',
  },
  {
    term: 'Watermark',
    definition:
      'A streaming concept that defines how long a system waits for late events before finalizing a time window.',
    related: ['Stream Processing', 'Windowing'],
    category: 'Streaming',
  },
  {
    term: 'Consumer Group',
    definition:
      'A set of Kafka consumers that coordinate to read a topic’s partitions in parallel, with each partition assigned to one consumer at a time.',
    related: ['Kafka', 'Partition'],
    category: 'Streaming',
  },
  {
    term: 'Schema Registry',
    definition:
      'A service that stores and validates event schemas, enabling safe schema evolution between producers and consumers.',
    related: ['Avro', 'Kafka'],
    category: 'Streaming',
  },
  {
    term: 'Data Governance',
    definition:
      'Policies and processes that define ownership, access, quality, lineage and retention for data assets.',
    related: ['Data Quality', 'Data Lineage'],
    category: 'Governance',
  },
  {
    term: 'Data Lineage',
    definition:
      'A record of how data flows and transforms from sources to downstream datasets, supporting impact analysis and debugging.',
    related: ['Data Governance', 'dbt'],
    category: 'Governance',
  },
  {
    term: 'Data Quality',
    definition:
      'The degree to which data is accurate, complete, consistent, timely, valid and unique for its intended use.',
    related: ['Data Validation', 'Data Governance'],
    category: 'Governance',
  },
  {
    term: 'Data Observability',
    definition:
      'Monitoring data pipelines and datasets for freshness, volume, schema, distribution and lineage issues before users notice.',
    related: ['Data Quality', 'Alerting'],
    category: 'Governance',
  },
  {
    term: 'Virtual Warehouse',
    definition:
      'A configurable cluster of compute in Snowflake that runs queries independently of storage and can scale or suspend on demand.',
    related: ['Snowflake', 'Cost Optimization'],
    category: 'Platforms',
  },
  {
    term: 'Snowpark',
    definition:
      'Snowflake’s developer framework for writing DataFrame-style code in Python, Java or Scala that executes inside Snowflake.',
    related: ['Snowflake', 'DataFrame'],
    category: 'Platforms',
  },
  {
    term: 'Auto Loader',
    definition:
      'A Databricks feature that incrementally and efficiently ingests new files from cloud storage with schema inference and evolution.',
    related: ['Databricks', 'Ingestion'],
    category: 'Platforms',
  },
  {
    term: 'Unity Catalog',
    definition:
      'Databricks’ unified governance layer for catalogs, schemas, tables, permissions and lineage across workspaces.',
    related: ['Databricks', 'Data Governance'],
    category: 'Platforms',
  },
  {
    term: 'Infrastructure as Code (IaC)',
    definition:
      'Managing cloud infrastructure through versioned configuration files, enabling repeatable and reviewable environments.',
    related: ['Terraform', 'CI/CD'],
    category: 'DevOps',
  },
  {
    term: 'CI/CD',
    definition:
      'Continuous Integration and Continuous Delivery: automating testing, building and deployment of code and data assets.',
    related: ['GitHub Actions', 'Testing'],
    category: 'DevOps',
  },
  {
    term: 'Data Contract',
    definition:
      'An explicit agreement between data producers and consumers about schema, semantics, quality and availability.',
    related: ['Data Quality', 'Governance'],
    category: 'Governance',
  },
]

export const glossaryCategories = Array.from(
  new Set(glossary.map((item) => item.category)),
).sort()
