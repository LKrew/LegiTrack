# LegiTrack AWS Architecture

- EventBridge Scheduler triggers Lambda functions
- SQS queues buffer fetch/post jobs
- RDS PostgreSQL stores legislative data
- Four Lambda apps:
  - fetch-dispatcher
  - fetch-consumer
  - post-dispatcher
  - post-consumer
- Shared packages for config, contracts, database, domain, legiscan, posting, providers, observability
- Infrastructure managed with Terraform
