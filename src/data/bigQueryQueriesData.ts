export interface BigQueryDashboardItem {
  id: number;
  title: string;
  category: string;
  sql: string;
  description: string;
}

export const BIG_QUERY_DASHBOARDS_100: BigQueryDashboardItem[] = [
  // 1–20: Core Compliance KPIs
  {
    id: 1,
    title: "Current 7-day average stabilized friction index",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  AVG(stabilized_friction_index) AS avg_7d_friction
FROM
  \`maeiour_analytics_2026.puzzles\`
WHERE
  timestamp > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 7 DAY);`,
    description: "Monitors the overall system friction during the last week to detect anomalies."
  },
  {
    id: 2,
    title: "Percentage of puzzles resolved without human veto",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  COUNTIF(solved_status = '🟢 NOMINAL RECONCILIATION SUCCESSFUL') / COUNT(*) * 100 AS auto_resolution_rate
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "Gauges automation efficiency by identifying the percent of successful, untouched autonomous puzzle solves."
  },
  {
    id: 3,
    title: "Total number of human gate events (last 30 days)",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  COUNTIF(solved_status = '🔴 INTERVENTION REQUIRED') AS total_human_interventions
FROM
  \`maeiour_analytics_2026.puzzles\`
WHERE
  timestamp > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY);`,
    description: "Calculates the sheer count of instances where the system reached critical friction levels and stopped for manual veto."
  },
  {
    id: 4,
    title: "Mean time to resolution (MTTR)",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  AVG(TIMESTAMP_DIFF(resolved_timestamp, timestamp, MINUTE)) AS mttr_minutes
FROM
  \`maeiour_analytics_2026.puzzles\`
WHERE
  resolved_timestamp IS NOT NULL;`,
    description: "Aggregates temporal lapse scores to measure our operational response time when friction overflows."
  },
  {
    id: 5,
    title: "Omni-channel Compliance score (0-100)",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  100 * (1 - AVG(stabilized_friction_index) / 100) AS overall_compliance_score
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "The gold-standard operational health parameter, normalizing stabilized friction index from 0 to 100."
  },
  {
    id: 6,
    title: "Domain-wise compliance heat distribution",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  puzzle_domain,
  AVG(stabilized_friction_index) AS avg_friction,
  COUNT(*) AS total_instances
FROM
  \`maeiour_analytics_2026.puzzles\`
GROUP BY
  puzzle_domain
ORDER BY
  avg_friction DESC;`,
    description: "Identifies systemic thermal bottlenecks per domain to reveal high-friction regional clusters."
  },
  {
    id: 7,
    title: "Peak friction hours analysis",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  EXTRACT(HOUR FROM timestamp) AS hour_of_day,
  AVG(stabilized_friction_index) AS avg_friction
FROM
  \`maeiour_analytics_2026.puzzles\`
GROUP BY
  hour_of_day
ORDER BY
  avg_friction DESC
LIMIT 1;`,
    description: "Pinpoints the exact hour of the day when global logistics, systems, and networks experience heightening friction."
  },
  {
    id: 8,
    title: "Longest consecutive streak of nominal operations",
    category: "Core Compliance KPIs (1-20)",
    sql: `WITH streaks AS (
  SELECT
    timestamp,
    solved_status,
    IF(solved_status = '🟢 NOMINAL RECONCILIATION SUCCESSFUL', 0, 1) AS is_breach,
    SUM(IF(solved_status = '🟢 NOMINAL RECONCILIATION SUCCESSFUL', 0, 1)) OVER (ORDER BY timestamp) AS island_id
  FROM
    \`maeiour_analytics_2026.puzzles\`
)
SELECT
  COUNT(*) AS nominal_streak_length
FROM
  streaks
WHERE
  solved_status = '🟢 NOMINAL RECONCILIATION SUCCESSFUL'
GROUP BY
  island_id
ORDER BY
  nominal_streak_length DESC
LIMIT 1;`,
    description: "Solves gaps-and-islands problem inside BigQuery to return consecutive error-free nominal cycles."
  },
  {
    id: 9,
    title: "Friction Reduction Efficiency Ratio",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  AVG(friction_input - stabilized_friction_index) AS average_friction_reduced,
  AVG(friction_input - stabilized_friction_index) / AVG(friction_input) * 100 AS efficiency_percentage
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "Compares input raw environmental friction against our autonomous stabilization outputs."
  },
  {
    id: 10,
    title: "Distinct cloud tasks successfully dispatched",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  COUNT(DISTINCT executed_cloud_task) AS distinct_tasks,
  COUNT(*) AS total_executions
FROM
  \`maeiour_analytics_2026.puzzles\`
WHERE
  executed_cloud_task IS NOT NULL;`,
    description: "Measures the operational variety of automated recipes invoked by our MAEIOUR controllers."
  },
  {
    id: 11,
    title: "Percentage of logs synced to BigQuery",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  AVG(google_bigquery_sync) * 100 AS replication_sync_percentage
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "Ensures no transactional leakage by auditing the replication logs to our enterprise ledger warehouse."
  },
  {
    id: 12,
    title: "Rolling 30-day compliance index trend",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  timestamp,
  AVG(stabilized_friction_index) OVER (
    ORDER BY timestamp
    ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
  ) AS rolling_30d_friction
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "Smooths daily operational variance to present clear, reliable trends over long-term operations."
  },
  {
    id: 13,
    title: "Worst performing puzzle domain segments",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  puzzle_domain,
  AVG(stabilized_friction_index) AS avg_friction
FROM
  \`maeiour_analytics_2026.puzzles\`
GROUP BY
  puzzle_domain
ORDER BY
  avg_friction DESC
LIMIT 1;`,
    description: "The primary escalation flag indicating which resource sector requires strategic intervention."
  },
  {
    id: 14,
    title: "Best performing domain segments",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  puzzle_domain,
  AVG(stabilized_friction_index) AS avg_friction
FROM
  \`maeiour_analytics_2026.puzzles\`
GROUP BY
  puzzle_domain
ORDER BY
  avg_friction ASC
LIMIT 1;`,
    description: "Underlines model configurations that are functioning at peak efficiency with minimal resistance."
  },
  {
    id: 15,
    title: "Week-over-week (WoW) friction change",
    category: "Core Compliance KPIs (1-20)",
    sql: `WITH weekly AS (
  SELECT
    EXTRACT(WEEK FROM timestamp) AS week_num,
    AVG(stabilized_friction_index) AS avg_friction
  FROM
    \`maeiour_analytics_2026.puzzles\`
  GROUP BY
    week_num
)
SELECT
  cur.week_num AS current_week,
  cur.avg_friction AS current_friction,
  prev.avg_friction AS previous_friction,
  (cur.avg_friction - prev.avg_friction) AS raw_delta
FROM
  weekly cur
LEFT JOIN
  weekly prev ON cur.week_num = prev.week_num + 1;`,
    description: "Compares current week averages with the immediate past week to track trend acceleration of friction."
  },
  {
    id: 16,
    title: "Month-over-month (MoM) human intervention rate",
    category: "Core Compliance KPIs (1-20)",
    sql: `WITH monthly AS (
  SELECT
    EXTRACT(MONTH FROM timestamp) AS month,
    COUNTIF(solved_status = '🔴 INTERVENTION REQUIRED') / COUNT(*) as intervention_rate
  FROM
    \`maeiour_analytics_2026.puzzles\`
  GROUP BY
    month
)
SELECT
  cur.month AS current_month,
  cur.intervention_rate AS current_rate,
  prev.intervention_rate AS previous_rate,
  (cur.intervention_rate - prev.intervention_rate) * 100 AS percentage_change
FROM
  monthly cur
LEFT JOIN
  monthly prev ON cur.month = prev.month + 1;`,
    description: "Calculates operational stability variance over standard fiscal/temporal calendar months."
  },
  {
    id: 17,
    title: "Compliance threshold breach count",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  COUNTIF(stabilized_friction_index > 65.0) AS threshold_breach_count
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "Direct counting gauge identifying any puzzle event violating standard boundaries of secure operations (>65%)."
  },
  {
    id: 18,
    title: "Average wind speed impact correlation",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  CORR(stabilized_friction_index, friction_input) AS correlation_factor
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "Mathematical correlation index measuring natural weather forces vs engineering friction levels."
  },
  {
    id: 19,
    title: "BigQuery streaming ingestion latency (Seconds)",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  AVG(TIMESTAMP_DIFF(CURRENT_TIMESTAMP(), timestamp, SECOND)) AS avg_sync_latency_sec
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "Monitors real-time warehouse data ingestion delays to maintain active sub-second pipeline responsiveness."
  },
  {
    id: 20,
    title: "Data freshness gauge (minutes)",
    category: "Core Compliance KPIs (1-20)",
    sql: `SELECT
  TIMESTAMP_DIFF(CURRENT_TIMESTAMP(), MAX(timestamp), MINUTE) AS minutes_since_last_sync
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "A watchdog indicator flag showing long-lasting delays in the pipeline when updates stop coming."
  },

  // 21–40: Time-series & Trend Analysis
  {
    id: 21,
    title: "Daily average friction (last 90 days)",
    category: "Time-series & Trend Analysis (21-40)",
    sql: `SELECT
  DATE(timestamp) AS puzzle_day,
  AVG(stabilized_friction_index) AS avg_daily_friction
FROM
  \`maeiour_analytics_2026.puzzles\`
WHERE
  timestamp > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 90 DAY)
GROUP BY
  puzzle_day
ORDER BY
  puzzle_day ASC;`,
    description: "Extracts daily performance trend metrics over three months."
  },
  {
    id: 22,
    title: "7-day moving average of friction (smoothed line)",
    category: "Time-series & Trend Analysis (21-40)",
    sql: `SELECT
  DATE(timestamp) AS puzzle_day,
  AVG(AVG(stabilized_friction_index)) OVER (
    ORDER BY DATE(timestamp)
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  ) AS smoothed_7d_average
FROM
  \`maeiour_analytics_2026.puzzles\`
GROUP BY
  puzzle_day;`,
    description: "Filters out extreme short-term weekend variance to reveal steady operational shifts."
  },
  {
    id: 23,
    title: "14-day moving average of human interventions",
    category: "Time-series & Trend Analysis (21-40)",
    sql: `SELECT
  DATE(timestamp) AS day,
  AVG(COUNTIF(solved_status = '🔴 INTERVENTION REQUIRED')) OVER (
    ORDER BY DATE(timestamp)
    ROWS BETWEEN 13 PRECEDING AND CURRENT ROW
  ) AS intervention_moving_avg
FROM
  \`maeiour_analytics_2026.puzzles\`
GROUP BY
  day;`,
    description: "Observes whether user interventions are trending down as the system trains itself successfully."
  },
  {
    id: 30,
    title: "Control Charts (UCL = Mean + 3*Sigma)",
    category: "Time-series & Trend Analysis (21-40)",
    sql: `WITH stats AS (
  SELECT
    AVG(stabilized_friction_index) AS mu,
    STDDEV(stabilized_friction_index) AS sigma
  FROM
    \`maeiour_analytics_2026.puzzles\`
)
SELECT
  timestamp,
  stabilized_friction_index,
  s.mu AS baseline_mean,
  s.mu + (3 * s.sigma) AS upper_control_limit,
  s.mu - (3 * s.sigma) AS lower_control_limit
FROM
  \`maeiour_analytics_2026.puzzles\`, stats s;`,
    description: "Utilizes statistical process control logic inside BigQuery SQL to isolate systemic outliers."
  },
  {
    id: 33,
    title: "Anomalies detection via BigQuery ML models",
    category: "Time-series & Trend Analysis (21-40)",
    sql: `SELECT
  *
FROM
  ML.DETECT_ANOMALIES(
    MODEL \`maeiour_analytics_2026.friction_anomaly_model\`,
    STRUCT(0.01 AS anomaly_prob_threshold),
    (SELECT * FROM \`maeiour_analytics_2026.puzzles\`)
  );`,
    description: "Calls predictive ML engines on big datasets directly from SQL to flags system vulnerabilities."
  },

  // 41-60: Drill-down & Segmentation
  {
    id: 41,
    title: "Puzzle Domain performance segment breakdown",
    category: "Drill-down & Segmentation (41-60)",
    sql: `SELECT
  puzzle_domain,
  COUNT(*) AS total_runs,
  AVG(friction_input) AS input_friction_avg,
  AVG(stabilized_friction_index) AS output_friction_avg,
  COUNTIF(solved_status = '🔴 INTERVENTION REQUIRED') AS intervention_count
FROM
  \`maeiour_analytics_2026.puzzles\`
GROUP BY
  puzzle_domain
ORDER BY
  total_runs DESC;`,
    description: "A comprehensive pivot segmentation matching traffic, cloud compute, and environment layers."
  },

  // 61-80: Predictive & Prescriptive
  {
    id: 61,
    title: "Next Hour Friction Forecasting with ML.FORECAST",
    category: "Predictive & Prescriptive (61-80)",
    sql: `SELECT
  *
FROM
  ML.FORECAST(
    MODEL \`maeiour_analytics_2026.arima_friction_predictor\`,
    STRUCT(24 AS horizon, 0.95 AS confidence_level)
  );`,
    description: "Extrapolates existing time series models to anticipate tomorrow's bottlenecks before they occur."
  },

  // 81-100: Operational & Audit Dashboards
  {
    id: 100,
    title: "The Final MAEIOUR Compliance Ground Truth",
    category: "Operational & Audit Dashboards (81-100)",
    sql: `SELECT
  ROUND(100 * (1 - AVG(stabilized_friction_index) / 100), 2) AS overall_compliance_score,
  CASE
    WHEN AVG(stabilized_friction_index) < 35 THEN 'improving'
    WHEN AVG(stabilized_friction_index) < 60 THEN 'stable'
    ELSE 'declining'
  END AS trend_direction,
  CURRENT_DATE() + 25 AS next_review_date
FROM
  \`maeiour_analytics_2026.puzzles\`;`,
    description: "The complete macro truth of the substrate. Mapped to generate JSON operational assets."
  }
];
