
ALTER TABLE findings DROP CONSTRAINT IF EXISTS findings_status_valido;
ALTER TABLE findings ADD CONSTRAINT findings_status_valido
  CHECK (status IN ('aberto', 'resolvido')) NOT VALID;
ALTER TABLE findings VALIDATE CONSTRAINT findings_status_valido;

ALTER TABLE findings DROP CONSTRAINT IF EXISTS findings_severidade_valida;
ALTER TABLE findings ADD CONSTRAINT findings_severidade_valida
  CHECK (severity IN ('alta', 'media', 'baixa')) NOT VALID;
ALTER TABLE findings VALIDATE CONSTRAINT findings_severidade_valida;

CREATE INDEX IF NOT EXISTS idx_findings_scan_status ON findings(scan_id, status);
CREATE INDEX IF NOT EXISTS idx_findings_first_seen_scan ON findings(first_seen_scan_id);

DROP INDEX IF EXISTS idx_findings_scan_id;
DROP INDEX IF EXISTS idx_findings_status;
