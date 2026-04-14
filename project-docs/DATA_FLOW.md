# Data Flow Overview

## Fetch Flow
1. EventBridge Scheduler triggers fetch-dispatcher
2. fetch-dispatcher enqueues jobs to SQS
3. fetch-consumer processes SQS jobs and writes to RDS

## Post Flow
1. EventBridge Scheduler triggers post-dispatcher
2. post-dispatcher enqueues jobs to SQS
3. post-consumer processes SQS jobs and posts results
