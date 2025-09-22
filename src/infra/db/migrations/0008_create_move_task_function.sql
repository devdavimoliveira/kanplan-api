CREATE OR REPLACE FUNCTION move_task(
	p_task_id TEXT,
	p_new_column_id TEXT,
	p_task_before_id TEXT DEFAULT NULL,
	p_task_after_id TEXT DEFAULT NULL
) RETURNS VOID AS $$
DECLARE
	v_position_before NUMERIC;
	v_position_after NUMERIC;
	v_new_position NUMERIC;
	v_task_exists BOOLEAN;
	v_gap NUMERIC;
BEGIN
SELECT EXISTS(SELECT 1 FROM tasks WHERE id = p_task_id) INTO v_task_exists;
IF NOT v_task_exists THEN
  RAISE EXCEPTION 'Task com ID % não encontrada.', p_task_id;
END IF;
IF p_task_before_id IS NOT NULL THEN
  SELECT position INTO v_position_before FROM tasks WHERE id = p_task_before_id;
END IF;
IF p_task_after_id IS NOT NULL THEN
  SELECT position INTO v_position_after FROM tasks WHERE id = p_task_after_id;
END IF;
IF v_position_before IS NOT NULL AND v_position_after IS NOT NULL THEN
  v_new_position := (v_position_before + v_position_after) / 2;
  v_gap := v_position_after - v_position_before;
ELSIF v_position_before IS NOT NULL THEN
  v_new_position := v_position_before + 10;
  v_gap := 10;
ELSIF v_position_after IS NOT NULL THEN
  v_new_position := v_position_after - 10;
  v_gap := 10;
ELSE
  v_new_position := 10;
  v_gap := 10;
END IF;
UPDATE tasks
SET
  column_id = p_new_column_id,
  position = v_new_position
WHERE id = p_task_id;
IF v_gap IS NOT NULL AND v_gap < 0.01 THEN
  WITH reordered AS (
    SELECT id,
    ROW_NUMBER() OVER (PARTITION BY column_id ORDER BY position) * 10 AS new_position
    FROM tasks
    WHERE column_id = p_new_column_id
  )
  UPDATE tasks t
  SET position = r.new_position
  FROM reordered r
  WHERE t.id = r.id;
  END IF;
END;
$$ LANGUAGE plpgsql;