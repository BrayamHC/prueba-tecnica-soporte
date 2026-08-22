-- Part 3.2 (bonus): reporting query.
--
-- TODO: write a query that returns, per agent:
--   - open_tickets_count
--   - closed_tickets_count
--   - avg_resolution_hours (average time between the 'open' and 'closed'
--     rows in ticket_status_history for tickets of that agent)
--
-- Requirements:
--   - Use explicit JOINs (INNER/LEFT as appropriate), no correlated
--     subqueries where a JOIN + GROUP BY would do.
--   - Should read cleanly and perform well once the tables have millions
--     of rows — think about which columns need indexes.
--
-- Example of the shape expected (replace with your real query):
--
-- SELECT
--     a.agent_id,
--     a.full_name,
--     -- ... your aggregations here
-- FROM agents a
-- LEFT JOIN tickets t ON t.agent_id = a.agent_id
-- -- ...
-- GROUP BY a.agent_id, a.full_name;


-- TODO: add any additional indexes your query above needs, beyond the ones
-- already defined in schema.sql (idx_tickets_status, idx_tickets_priority,
-- idx_tickets_agent, idx_history_ticket). Justify each one in a comment.


-- Also part of 3.2: explain, in a comment here, how you would use EXPLAIN
-- (or EXPLAIN ANALYZE / the execution plan) to verify this query is using
-- indexes correctly on a table with millions of rows, and what you'd look
-- for in the output (e.g. type=ALL vs range/ref, rows examined, Using
-- filesort / Using temporary).
