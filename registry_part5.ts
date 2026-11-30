import { McpToolDefinition } from "./tools_registry";

export const REGISTRY_PART_5: McpToolDefinition[] = [
  {
    name: "forward_topics_from_group",
    description: "Copy all forum topics from one supergroup to another WITHOUT 'Forwarded from' tag.",
    inputSchema: {
      properties: {
        from_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "From Chat Id" },
        to_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "To Chat Id" },
        delay: { default: 0.5, title: "Delay", type: "number" },
        job_id: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Job Id" },
        force: { default: false, title: "Force", type: "boolean" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["from_chat_id", "to_chat_id"],
      title: "forward_topics_from_groupArguments",
      type: "object",
    },
  },
  {
    name: "analyze_chat_content",
    description: "Scan a chat and return a structured content inventory with duplicate clusters and quality summary.",
    inputSchema: {
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        limit: { default: 500, title: "Limit", type: "integer" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["chat_id"],
      title: "analyze_chat_contentArguments",
      type: "object",
    },
  },
  {
    name: "curate_content_to_group",
    description: "Curate content from a source chat into a target supergroup (or forum topic) with duplicate detection.",
    inputSchema: {
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Chat Id" },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Chat Id" },
        target_topic_id: { anyOf: [{ type: "integer" }, { type: "null" }], default: null, title: "Target Topic Id" },
        delay: { default: 0.5, title: "Delay", type: "number" },
        job_id: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Job Id" },
        force: { default: false, title: "Force", type: "boolean" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["source_chat_id", "target_chat_id"],
      title: "curate_content_to_groupArguments",
      type: "object",
    },
  },
  {
    name: "migrate_topics_autonomous",
    description: "Autonomous topic migration with deduplication, noise cleanup, incremental copy, and verification.",
    inputSchema: {
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Chat Id" },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Chat Id" },
        job_id: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Job Id" },
        dry_run: { default: false, title: "Dry Run", type: "boolean" },
        force_refresh: { default: false, title: "Force Refresh", type: "boolean" },
        delay: { default: 2.0, title: "Delay", type: "number" },
        batch_delay: { default: 5.0, title: "Batch Delay", type: "number" },
        inter_topic_delay: { default: 10.0, title: "Inter Topic Delay", type: "number" },
        limit_per_topic: { default: 0, title: "Limit Per Topic", type: "integer" },
        skip_existing: { default: true, title: "Skip Existing", type: "boolean" },
        cleanup_noise_first: { default: true, title: "Cleanup Noise First", type: "boolean" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["source_chat_id", "target_chat_id"],
      title: "migrate_topics_autonomousArguments",
      type: "object",
    },
  },
  {
    name: "get_migration_state",
    description: "Get the full migration state for a job.",
    inputSchema: {
      properties: {
        job_id: { title: "Job Id", type: "string" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["job_id"],
      title: "get_migration_stateArguments",
      type: "object",
    },
  },
  {
    name: "get_topic_transfer_status",
    description: "Check the transfer status of a single topic.",
    inputSchema: {
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        topic_id: { title: "Topic Id", type: "integer" },
        job_id: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Job Id" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["chat_id", "topic_id"],
      title: "get_topic_transfer_statusArguments",
      type: "object",
    },
  },
  {
    name: "analyze_topic_messages",
    description: "Analyze all messages in a topic from first to last with noise and deduplication hashes.",
    inputSchema: {
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        topic_id: { title: "Topic Id", type: "integer" },
        limit: { default: 0, title: "Limit", type: "integer" },
        include_noise: { default: false, title: "Include Noise", type: "boolean" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["chat_id", "topic_id"],
      title: "analyze_topic_messagesArguments",
      type: "object",
    },
  },
  {
    name: "resume_migration_job",
    description: "Resume a previously started migration job.",
    inputSchema: {
      properties: {
        job_id: { title: "Job Id", type: "string" },
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Chat Id" },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Chat Id" },
        max_retries: { default: 3, title: "Max Retries", type: "integer" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["job_id", "source_chat_id", "target_chat_id"],
      title: "resume_migration_jobArguments",
      type: "object",
    },
  },
  {
    name: "copy_topic_selective",
    description: "Copy selected messages from a topic based on media, date, views, or noise criteria.",
    inputSchema: {
      properties: {
        from_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "From Chat Id" },
        topic_id: { title: "Topic Id", type: "integer" },
        to_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "To Chat Id" },
        target_topic_id: { title: "Target Topic Id", type: "integer" },
        include_noise: { default: false, title: "Include Noise", type: "boolean" },
        media_types: { anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }], default: null, title: "Media Types" },
        exclude_media_types: { anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }], default: null, title: "Exclude Media Types" },
        has_media: { anyOf: [{ type: "boolean" }, { type: "null" }], default: null, title: "Has Media" },
        has_text: { anyOf: [{ type: "boolean" }, { type: "null" }], default: null, title: "Has Text" },
        min_views: { anyOf: [{ type: "integer" }, { type: "null" }], default: null, title: "Min Views" },
        limit: { default: 0, title: "Limit", type: "integer" },
        delay: { default: 2.0, title: "Delay", type: "number" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["from_chat_id", "topic_id", "to_chat_id", "target_topic_id"],
      title: "copy_topic_selectiveArguments",
      type: "object",
    },
  },
  {
    name: "migrate_group_comprehensive",
    description: "Analyze entire group, remove duplicates, and sync all topics oldest-first.",
    inputSchema: {
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Chat Id" },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Chat Id" },
        job_id: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Job Id" },
        delay: { default: 2.0, title: "Delay", type: "number" },
        limit_per_topic: { default: 0, title: "Limit Per Topic", type: "integer" },
        dry_run: { default: false, title: "Dry Run", type: "boolean" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["source_chat_id", "target_chat_id"],
      title: "migrate_group_comprehensiveArguments",
      type: "object",
    },
  },
  {
    name: "compare_chats",
    description: "Compare two forum-enabled supergroups with summary_only and cursor pagination.",
    inputSchema: {
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Chat Id" },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Chat Id" },
        summary_only: { default: false, title: "Summary Only", type: "boolean" },
        offset: { default: 0, title: "Offset", type: "integer" },
        limit: { default: 50, title: "Limit", type: "integer" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["source_chat_id", "target_chat_id"],
      title: "compare_chatsArguments",
      type: "object",
    },
  },
  {
    name: "abort_migration",
    description: "Abort a running or pending migration job.",
    inputSchema: {
      properties: {
        job_id: { title: "Job Id", type: "string" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["job_id"],
      title: "abort_migrationArguments",
      type: "object",
    },
  },
  {
    name: "cleanup_inactive_topics",
    description: "Find and close/hide topics inactive for N days.",
    inputSchema: {
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        inactivity_days: { default: 90, title: "Inactivity Days", type: "integer" },
        action: { default: "close", title: "Action", type: "string" },
        dry_run: { default: true, title: "Dry Run", type: "boolean" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["chat_id"],
      title: "cleanup_inactive_topicsArguments",
      type: "object",
    },
  },
  {
    name: "get_chat_activity_stats",
    description: "Return activity statistics for a chat.",
    inputSchema: {
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        days: { default: 30, title: "Days", type: "integer" },
        group_by: { default: "day", title: "Group By", type: "string" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["chat_id"],
      title: "get_chat_activity_statsArguments",
      type: "object",
    },
  },
  {
    name: "find_topics_by_title",
    description: "Find topics matching a title query.",
    inputSchema: {
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        title_query: { title: "Title Query", type: "string" },
        exact: { default: false, title: "Exact", type: "boolean" },
        case_sensitive: { default: false, title: "Case Sensitive", type: "boolean" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["chat_id", "title_query"],
      title: "find_topics_by_titleArguments",
      type: "object",
    },
  },
  {
    name: "export_chat_to_file",
    description: "Export chat message history to a file.",
    inputSchema: {
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        output_path: { title: "Output Path", type: "string" },
        fmt: { default: "json", title: "Fmt", type: "string" },
        limit: { default: 0, title: "Limit", type: "integer" },
        topic_id: { anyOf: [{ type: "integer" }, { type: "null" }], default: null, title: "Topic Id" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["chat_id", "output_path"],
      title: "export_chat_to_fileArguments",
      type: "object",
    },
  },
  {
    name: "notify_on_complete",
    description: "Register a webhook URL to be called when a migration job completes.",
    inputSchema: {
      properties: {
        job_id: { title: "Job Id", type: "string" },
        callback_url: { title: "Callback Url", type: "string" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["job_id", "callback_url"],
      title: "notify_on_completeArguments",
      type: "object",
    },
  },
  {
    name: "check_duplicate",
    description: "Check if a message already exists in processed_messages by source_message_id or content_hash.",
    inputSchema: {
      properties: {
        source_channel_id: { title: "Source Channel Id", type: "string" },
        source_message_id: { title: "Source Message Id", type: "string" },
        content_hash: { title: "Content Hash", type: "string" },
        account: { default: null, title: "Account", type: "string" },
      },
      required: ["source_channel_id", "source_message_id", "content_hash"],
      title: "check_duplicateArguments",
      type: "object",
    },
  },
  {
    name: "record_message_status",
    description: "Insert or update status/failure_reason in processed_messages.",
    inputSchema: {
      properties: {
        source_channel_id: { title: "Source Channel Id", type: "string" },
        source_message_id: { title: "Source Message Id", type: "string" },
        content_hash: { title: "Content Hash", type: "string" },
        status: { title: "Status", type: "string" },
        target_topic_id: { default: null, title: "Target Topic Id", type: "string" },
        failure_reason: { default: null, title: "Failure Reason", type: "string" },
        account: { default: null, title: "Account", type: "string" },
      },
      required: ["source_channel_id", "source_message_id", "content_hash", "status"],
      title: "record_message_statusArguments",
      type: "object",
    },
  },
  {
    name: "audit_series_sequence",
    description: "Query series_episodes for a given series and season to detect missing episodes.",
    inputSchema: {
      properties: {
        series_name: { title: "Series Name", type: "string" },
        season_number: { title: "Season Number", type: "integer" },
        account: { default: null, title: "Account", type: "string" },
      },
      required: ["series_name", "season_number"],
      title: "audit_series_sequenceArguments",
      type: "object",
    },
  },
  {
    name: "add_series_episode_tool",
    description: "Add a series episode record to the database.",
    inputSchema: {
      properties: {
        series_name: { title: "Series Name", type: "string" },
        season_number: { title: "Season Number", type: "integer" },
        episode_number: { title: "Episode Number", type: "integer" },
        telegram_message_id: { default: null, title: "Telegram Message Id", type: "string" },
        topic_id: { default: null, title: "Topic Id", type: "string" },
        account: { default: null, title: "Account", type: "string" },
      },
      required: ["series_name", "season_number", "episode_number"],
      title: "add_series_episode_toolArguments",
      type: "object",
    },
  },
  {
    name: "get_message_status_tool",
    description: "Get the status of a processed message by content hash.",
    inputSchema: {
      properties: {
        content_hash: { title: "Content Hash", type: "string" },
        account: { default: null, title: "Account", type: "string" },
      },
      required: ["content_hash"],
      title: "get_message_status_toolArguments",
      type: "object",
    },
  },
  {
    name: "compute_content_hash_tool",
    description: "Compute a SHA-256 content hash for deduplication.",
    inputSchema: {
      properties: {
        text: { title: "Text", type: "string" },
        file_name: { default: "", title: "File Name", type: "string" },
        file_size_bytes: { default: 0, title: "File Size Bytes", type: "integer" },
        account: { default: null, title: "Account", type: "string" },
      },
      required: ["text"],
      title: "compute_content_hash_toolArguments",
      type: "object",
    },
  },
  {
    name: "initialize_database",
    description: "Initialize the media database tables and KV persistence.",
    inputSchema: {
      properties: { account: { default: null, title: "Account", type: "string" } },
      title: "initialize_databaseArguments",
      type: "object",
    },
  },
  {
    name: "list_tool_categories",
    description: "List every tool category with tool counts and example tool names.",
    inputSchema: { properties: {}, title: "list_tool_categoriesArguments", type: "object" },
  },
  {
    name: "search_tools",
    description: "Search available tools by keyword, optionally filtered by category.",
    inputSchema: {
      properties: {
        query: { title: "Query", type: "string" },
        category: { default: null, title: "Category", type: "string" },
      },
      required: ["query"],
      title: "search_toolsArguments",
      type: "object",
    },
  },
  {
    name: "telegram_health_check",
    description: "Check the health of this Telegram MCP server.",
    inputSchema: { properties: {}, title: "telegram_health_checkArguments", type: "object" },
  },
  {
    name: "get_topic_message_count",
    description: "Query message counts for one or more forum topics (up to 30) without loading message bodies.",
    inputSchema: {
      properties: {
        chat_id: { title: "Chat Id", type: ["string", "number"] },
        topic_ids: { items: { type: "number" }, title: "Topic Ids", type: ["array", "number"] },
      },
      required: ["chat_id", "topic_ids"],
      title: "get_topic_message_countArguments",
      type: "object",
    },
  },
  {
    name: "record_topic_binding",
    description: "Register a permanent binding between a series name and a forum topic_id in the database.",
    inputSchema: {
      type: "object",
      properties: {
        series_name: { type: "string", title: "Series Name" },
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        topic_id: { type: "integer", title: "Topic Id" },
        binding_type: { type: "string", default: "PRIMARY", title: "Binding Type" },
        last_synced_msg_id: { type: "integer", default: 0, title: "Last Synced Msg Id" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["series_name", "chat_id", "topic_id"],
      title: "record_topic_bindingArguments",
    },
  },
  {
    name: "get_topic_binding",
    description: "Query the database for the forum topic bound to a series name or list all bindings in a chat.",
    inputSchema: {
      type: "object",
      properties: {
        series_name: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Series Name" },
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }, { type: "null" }], default: null, title: "Chat Id" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      title: "get_topic_bindingArguments",
    },
  },
  {
    name: "record_migration_progress",
    description: "Record and update the progress of large migration jobs in migration_jobs.",
    inputSchema: {
      type: "object",
      properties: {
        job_id: { type: "string", title: "Job Id" },
        source_topic_id: { anyOf: [{ type: "integer" }, { type: "null" }], default: null, title: "Source Topic Id" },
        target_topic_id: { anyOf: [{ type: "integer" }, { type: "null" }], default: null, title: "Target Topic Id" },
        increment: { type: "integer", default: 0, title: "Increment" },
        status: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Status" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["job_id"],
      title: "record_migration_progressArguments",
    },
  },
  {
    name: "strict_reorder_topic",
    description: "Strict ordered episode re-send: fixes reversed episode topics in ascending episode order.",
    inputSchema: {
      type: "object",
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Chat Id" },
        source_topic_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Topic Id" },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Chat Id" },
        target_topic_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Topic Id" },
        delay: { type: "number", default: 2.5, title: "Delay" },
        wipe_target: { type: "boolean", default: false, title: "Wipe Target" },
        confirm_wipe: { type: "boolean", default: false, title: "Confirm Wipe" },
        verify: { type: "boolean", default: true, title: "Verify" },
        account: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Account" },
      },
      required: ["source_chat_id", "source_topic_id", "target_chat_id", "target_topic_id"],
      title: "strict_reorder_topicArguments",
    },
  },
  {
    name: "query_media_db",
    description: "Run a read-only SELECT or PRAGMA query against the media database stores (blocks writes).",
    inputSchema: {
      type: "object",
      properties: {
        sql: { type: "string", title: "SQL Query" },
      },
      required: ["sql"],
      title: "query_media_dbArguments",
    },
  },
  {
    name: "db_parity_check",
    description: "Audit database parity across topic_bindings, migration_jobs, and audit_checkpoints.",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }, { type: "null" }], default: null, title: "Chat Id" },
      },
      title: "db_parity_checkArguments",
    },
  },
  {
    name: "save_audit_checkpoint",
    description: "Save or update an audit sweep checkpoint (persisted to Cloudflare KV).",
    inputSchema: {
      type: "object",
      properties: {
        sweep_name: { type: "string", title: "Sweep Name" },
        last_topic_id: { anyOf: [{ type: "integer" }, { type: "null" }], default: null, title: "Last Topic Id" },
        processed_count: { type: "integer", default: 0, title: "Processed Count" },
        status: { type: "string", default: "IN_PROGRESS", title: "Status" },
        metadata_json: { anyOf: [{ type: "string" }, { type: "object" }, { type: "null" }], default: null, title: "Metadata Json" },
      },
      required: ["sweep_name"],
      title: "save_audit_checkpointArguments",
    },
  },
  {
    name: "get_audit_checkpoint",
    description: "Retrieve an audit sweep checkpoint by sweep_name.",
    inputSchema: {
      type: "object",
      properties: {
        sweep_name: { type: "string", title: "Sweep Name" },
      },
      required: ["sweep_name"],
      title: "get_audit_checkpointArguments",
    },
  },
  {
    name: "batch_edit_captions",
    description: "Edit captions on multiple messages in a chat with FloodWait retry and batch pausing.",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        edits: {
          type: "array",
          items: {
            type: "object",
            properties: {
              message_id: { type: "integer" },
              caption: { type: "string" },
            },
            required: ["message_id", "caption"],
          },
          title: "Edits",
        },
        delay: { type: "number", default: 0.5, title: "Delay" },
        batch_size: { type: "integer", default: 10, title: "Batch Size" },
        pause_seconds: { type: "number", default: 3.0, title: "Pause Seconds" },
      },
      required: ["chat_id", "edits"],
      title: "batch_edit_captionsArguments",
    },
  },
  {
    name: "sync_topic_delta",
    description: "Sync only new messages in a topic since last_synced_msg_id and update the cursor.",
    inputSchema: {
      type: "object",
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Source Chat Id" },
        source_topic_id: { type: "integer", title: "Source Topic Id" },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Target Chat Id" },
        target_topic_id: { type: "integer", title: "Target Topic Id" },
        series_name: { anyOf: [{ type: "string" }, { type: "null" }], default: null, title: "Series Name" },
        last_synced_msg_id: { type: "integer", default: 0, title: "Last Synced Msg Id" },
        limit: { type: "integer", default: 50, title: "Limit" },
        delay: { type: "number", default: 0.5, title: "Delay" },
        batch_size: { type: "integer", default: 10, title: "Batch Size" },
        pause_seconds: { type: "number", default: 3.0, title: "Pause Seconds" },
        dry_run: { type: "boolean", default: false, title: "Dry Run" },
      },
      required: ["source_chat_id", "source_topic_id", "target_chat_id", "target_topic_id"],
      title: "sync_topic_deltaArguments",
    },
  },
  {
    name: "audit_topic_sequence",
    description: "Audit episode numbering inside a topic (ASCENDING, REVERSED, GAPS, DUPLICATES).",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }], title: "Chat Id" },
        topic_id: { type: "integer", title: "Topic Id" },
        limit: { type: "integer", default: 200, title: "Limit" },
      },
      required: ["chat_id", "topic_id"],
      title: "audit_topic_sequenceArguments",
    },
  },

  {
    name: "get_topic_media_manifest",
    description: "Return message_id, filename, caption, size, duration, doc_id for a topic without downloading media.",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        topic_id: { type: "integer" },
        limit: { type: "integer", default: 200 },
        include_noise: { type: "boolean", default: false },
      },
      required: ["chat_id", "topic_id"],
    },
  },
  {
    name: "verify_rebuild_gate",
    description: "Lightweight post-rebuild verification gate checking episode order, inversions, and expected count.",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        topic_id: { type: "integer" },
        expected_count: { type: "integer" },
        max_inversions: { type: "integer", default: 0 },
      },
      required: ["chat_id", "topic_id"],
    },
  },
  {
    name: "get_rate_limit_status",
    description: "Return remaining FloodWait/GEN-ERR cooldown seconds and quota health.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "claim_idempotency_key",
    description: "Claim or inspect an idempotency key for (chat_id, topic_id, operation) with normalized chat_id.",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        topic_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        operation: { type: "string" },
        status: { type: "string", default: "IN_PROGRESS" },
      },
      required: ["chat_id", "topic_id", "operation"],
    },
  },
  {
    name: "complete_idempotency_key",
    description: "Mark an idempotency key (chat_id, topic_id, operation) as COMPLETED or FAILED.",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        topic_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        operation: { type: "string" },
        status: { type: "string", default: "COMPLETED" },
      },
      required: ["chat_id", "topic_id", "operation"],
    },
  },
  {
    name: "save_id_map_checkpoint",
    description: "Save old_message_id -> new_message_id mappings so rebuilds resume without re-scanning.",
    inputSchema: {
      type: "object",
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        source_topic_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        target_topic_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        mappings: { type: "array", items: { type: "object" } },
      },
      required: ["source_chat_id", "source_topic_id", "target_chat_id", "target_topic_id", "mappings"],
    },
  },
  {
    name: "get_id_map_checkpoint",
    description: "Retrieve saved old->new message ID map and resume checkpoint for a topic pair.",
    inputSchema: {
      type: "object",
      properties: {
        source_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        source_topic_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
        target_chat_id: { anyOf: [{ type: "integer" }, { type: "string" }] },
      },
      required: ["source_chat_id", "source_topic_id", "target_chat_id"],
    },
  },
,
  {
    name: "edit_media",
    description: "Replace the media in an existing message using another message's media (from_message_id).",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { type: ["string", "number"] },
        message_id: { type: "integer" },
        from_chat_id: { type: ["string", "number"] },
        from_message_id: { type: "integer" },
        caption: { type: "string" }
      },
      required: ["chat_id", "message_id", "from_message_id"]
    }
  },
  {
    name: "replace_media",
    description: "Alias for edit_media: replace the media in an existing message using from_message_id.",
    inputSchema: {
      type: "object",
      properties: {
        chat_id: { type: ["string", "number"] },
        message_id: { type: "integer" },
        from_chat_id: { type: ["string", "number"] },
        from_message_id: { type: "integer" },
        caption: { type: "string" }
      },
      required: ["chat_id", "message_id", "from_message_id"]
    }
  }
];
