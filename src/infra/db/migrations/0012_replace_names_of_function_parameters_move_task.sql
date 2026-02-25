DROP FUNCTION IF EXISTS move_task(p_task_id text, p_new_column_id text, p_task_before_id text, p_task_after_id text);

CREATE OR REPLACE FUNCTION move_task(
	p_task_id TEXT,
	p_target_column_id TEXT,
	p_task_above_id TEXT DEFAULT NULL,
	p_task_below_id TEXT DEFAULT NULL
) RETURNS VOID AS $$
DECLARE
	v_position_above NUMERIC;
	v_position_below NUMERIC;
	v_new_position NUMERIC;
	v_task_exists BOOLEAN;
	v_gap NUMERIC;
BEGIN
SELECT EXISTS(SELECT 1 FROM tasks WHERE id = p_task_id) INTO v_task_exists;
IF NOT v_task_exists THEN
  RAISE EXCEPTION 'Task com ID % não encontrada.', p_task_id;
END IF;
IF p_task_above_id IS NOT NULL THEN
  SELECT position INTO v_position_above FROM tasks WHERE id = p_task_above_id;
END IF;
IF p_task_below_id IS NOT NULL THEN
  SELECT position INTO v_position_below FROM tasks WHERE id = p_task_below_id;
END IF;
IF v_position_above IS NOT NULL AND v_position_below IS NOT NULL THEN
  v_new_position := (v_position_above + v_position_below) / 2;
  v_gap := v_position_below - v_position_above;
ELSIF v_position_above IS NOT NULL THEN
  v_new_position := v_position_above + 10;
  v_gap := 10;
ELSIF v_position_below IS NOT NULL THEN
  v_new_position := v_position_below - 10;
  v_gap := 10;
ELSE
  v_new_position := 10;
  v_gap := 10;
END IF;
UPDATE tasks
SET
  column_id = p_target_column_id,
  position = v_new_position
WHERE id = p_task_id;
IF v_gap IS NOT NULL AND v_gap < 0.01 THEN
  WITH reordered AS (
    SELECT id,
    ROW_NUMBER() OVER (PARTITION BY column_id ORDER BY position) * 10 AS new_position
    FROM tasks
    WHERE column_id = p_target_column_id
  )
  UPDATE tasks t
  SET position = r.new_position
  FROM reordered r
  WHERE t.id = r.id;
  END IF;
END;
$$ LANGUAGE plpgsql;